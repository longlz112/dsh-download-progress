import test, { after } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, readFileSync, readdirSync, appendFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import * as download from '../index.js'
import { downloads, absolute } from '../commands.js'

const dir = mkdtempSync(path.join(tmpdir(), 'dsh-activity-test-'))
const oldHome = process.env.DSH_HOME
process.env.DSH_HOME = dir
after(() => {
  if (oldHome === undefined) delete process.env.DSH_HOME
  else process.env.DSH_HOME = oldHome
  if (path.dirname(dir) === path.resolve(tmpdir()) && path.basename(dir).startsWith('dsh-activity-test-'))
    rmSync(dir, { recursive: true })
})
function setup(t) {
  const routes = new Map(),
    hooks = new Map(),
    cleanups = [],
    sessions = new Map()
  const services = { sessions }
  const host = {
    on(name, fn) {
      if (!hooks.has(name)) hooks.set(name, [])
      hooks.get(name).push(fn)
    },
    inject(names, fn) {
      fn(host)
    },
    effect(fn) {
      cleanups.push(fn())
    },
    webServer: {
      register(route) {
        routes.set(route.path, route.resource)
        return () => routes.delete(route.path)
      },
    },
    get(name) {
      return services[name]
    },
    logger: { warn() {} },
  }
  download.apply(host)
  function session(id = randomUUID(), extra = {}) {
    const s = { id, header: { cwd: dir, ...extra } }
    sessions.set(id, s)
    return s
  }
  function emit(name, ...args) {
    for (const fn of hooks.get(name) || []) fn(...args)
  }
  function start(s, name, args, options = {}) {
    const exec = {
      agent: { session: s },
      name,
      arguments: args,
      callId: randomUUID(),
      signal: new AbortController().signal,
      ...options,
    }
    const chain = hooks.get('tools/execute') || []
    let invoked = 0
    chain.reduceRight(
      (next, fn) => () => fn(exec, next),
      () => {
        invoked++
      },
    )()
    assert.equal(invoked, 1)
    return exec
  }
  function finish(exec, value = {}, isError = false) {
    emit('tools/result', exec, { value, isError })
  }
  function request(pkg, s, rev = '', kind = 'owner') {
    const url = new URL('http://localhost/api/' + pkg.name)
    url.searchParams.set('session', s.id)
    url.searchParams.set('rev', rev)
    return routes.get(url.pathname)(new Request(url), { principal: { kind } })
  }
  const load = async (...args) => (await request(...args)).json()
  const close = () => {
    while (cleanups.length) cleanups.pop()?.()
  }
  t.after(close)
  return { emit, session, start, finish, request, load, close, services }
}
const parse = (command, name = 'pwsh') => downloads({ name, arguments: { command } }, dir)
const link = 'https://host.test/model.bin'

test('识别下载命令，解析路径和参数，去除网址身份信息', () => {
  const list = [
    ['curl.exe -L -o "test a.bin" https://name:pass@host.test/model.bin?token=secret#part', 'test a.bin'],
    ['curl -fsSLo model.bin --url=' + link, 'model.bin'],
    ['curl -fLO ' + link, 'model.bin'],
    ['curl --output="model.bin" ' + link, 'model.bin'],
    ['curl --output-dir part -o a.bin ' + link, path.join('part', 'a.bin')],
    ['wget -O dest.bin ' + link, 'dest.bin'],
    ['wget -qO dest.bin ' + link, 'dest.bin'],
    ['wget -P part ' + link, path.join('part', 'model.bin')],
    ['Invoke-WebRequest -Uri ' + link + ' -OutFile "new model.bin"', 'new model.bin'],
    ['Invoke-WebRequest ' + link + ' -OutFile (Join-Path $PWD "test model.bin")', 'test model.bin'],
    [
      '@\'\nimport urllib.request\nurllib.request.urlretrieve("' + link + '","test.bin")\n\'@ | python -',
      'test.bin',
    ],
    ['$url="' + link + '"; $dest = Join-Path $PWD "out folder"; iwr -Uri $url -OutFile $dest', 'out folder'],
    ['irm ' + link + ' -Outfile rest.bin', 'rest.bin'],
    ['Start-BitsTransfer -Source ' + link + ' -Destination saved.bin', 'saved.bin'],
    ['aria2c -d objs -o file.bin ' + link, path.join('objs', 'file.bin')],
    ['Set-Location part; curl ' + link + ' > model.bin', path.join('part', 'model.bin')],
    ['python -c "import urllib.request; urllib.request.urlretrieve(\'' + link + "', 'out.bin')\"", 'out.bin'],
    ["python -c \"open('x.bin','wb').write(requests.get('" + link + '\').content)"', 'x.bin'],
    ['(New-Object System.Net.WebClient).DownloadFile("' + link + '","x.bin")', 'x.bin'],
  ]
  for (const [cmd, dest] of list) {
    const got = parse(cmd)
    assert.equal(got.length, 1, cmd)
    assert.equal(got[0].file, path.join(dir, dest), cmd)
    assert.equal(got[0].url, link, cmd)
  }
  assert.equal(parse('curl -o one ' + link + ' -o two https://host.test/y').length, 2)
  assert.equal(
    parse('python3 - <<\'PY\'\nopen("x.bin","wb").write(requests.get("' + link + '").content)\nPY', 'bash')[0]
      .file,
    path.join(dir, 'x.bin'),
  )
  assert.equal(
    parse('iwr ' + link + ' -OutFile "$env:TEMP\\x.bin"')[0].file,
    path.normalize(tmpdir() + '\\x.bin'),
  )
})

test('普通浏览、仅查询响应头、打印命令、空设备和注释不生成面板', () => {
  for (const cmd of [
    'curl ' + link,
    'curl -I -o name ' + link,
    'curl -sLI -o name ' + link,
    'wget --spider ' + link,
    'wget -qO- ' + link,
    'curl -o NUL ' + link,
    'iwr ' + link,
    'echo "curl -o name ' + link + '"',
    'Get-Item a.txt # curl -o name ' + link,
    'curl -o f file:///a',
  ]) {
    assert.equal(parse(cmd).length, 0, cmd)
  }
  assert.equal(absolute('$env:SECRET', dir), undefined)
})

test('解析真实进度，缺失总量时不猜测', () => {
  const row = {}
  download.meter(row, '  0     0    0     0    0     0   0  0 --:--:-- --:--:--')
  assert.deepEqual(row, {})
  download.meter(row, ' 75  4.00M  75  3.00M   0      0 678.2k      0   00:06   00:05   00:01 680.9k')
  assert.equal(row.percent, 75)
  assert.equal(row.total, undefined)
  download.meter(row, 'Length: 4194304 (4.0M)\r\n 80% saved')
  assert.deepEqual(row, { percent: 80, total: 4194304 })
})

test('子任务汇入主对话，分叉对话和其他会话保持独立', async (t) => {
  const h = setup(t),
    s = h.session(),
    child = h.session(undefined, { origin: 'subagent', parentSession: s.id })
  const fork = h.session(undefined, { origin: 'fork', parentSession: s.id })
  const c = h.start(child, 'pwsh', { command: 'curl -o child.bin ' + link })
  assert.equal((await h.load(download, s)).rows[0].child, true)
  assert.equal((await h.load(download, fork)).rows.length, 0)
  h.finish(c, {}, true)
  assert.equal((await h.load(download, s)).rows[0].state, 'failed')
})

test('进度、增量查询、后台任务、完成、重启后恢复及只读权限', async (t) => {
  const h = setup(t),
    s = h.session(),
    file = path.join(dir, 'download.bin')
  const before = await h.load(download, s)
  assert.equal((await h.request(download, s, before.rev)).status, 204)
  assert.equal((await h.request(download, s, '', 'guest')).status, 403)
  h.services.jobs = { readAt: () => ({ next: 1, chunks: [{ text: '\r 50% \r' }] }) }
  const e = h.start(s, 'pwsh', { command: 'curl -o download.bin ' + link + '?access_token=private' })
  const data = { owner: s.id, jobId: 'test', toolCall: { callId: e.callId } }
  h.emit('session/event', s, { type: 'job/registered', data })
  h.finish(e, { kind: 'background', jobId: data.jobId })
  writeFileSync(file, '1234')
  await delay(650)
  const midway = await h.load(download, s, before.rev)
  assert.equal(midway.delta, true)
  assert.equal(midway.rows[0].bytes, 4)
  assert.equal(midway.rows[0].percent, 50)
  assert.equal(midway.rows[0].state, 'running')
  appendFileSync(file, '5678')
  h.emit('session/event', s, {
    type: 'job/settled',
    data: { ...data, status: 'completed', detail: 'exit code: 0' },
  })
  const final = await h.load(download, s)
  assert.equal(final.rows[0].state, 'done')
  assert.equal(final.rows[0].bytes, 8)
  assert.equal(final.rows[0].percent, 100)
  assert.equal(final.rows.length, 1)
  h.close()
  const h2 = setup(t)
  const again = await h2.load(download, s, final.rev)
  assert.equal(again.delta, false)
  assert.deepEqual(again.rows, final.rows)
  const saved = path.join(dir, 'activity', download.name)
  for (const f of readdirSync(saved))
    assert.ok(!readFileSync(path.join(saved, f), 'utf8').includes('access_token'))
})

test('下载失败、取消、中断、目标未改变和远端命令区分处理', async (t) => {
  const h = setup(t),
    s = h.session()
  const run = (extra = {}) => h.start(s, 'pwsh', { command: 'curl -o state.bin ' + link }, extra)
  h.finish(run({ host: {} }))
  h.finish(run(), { exitCode: 1 })
  h.finish(run({ signal: AbortSignal.abort() }))
  h.finish(run())
  const e = run()
  h.finish(e, { jobId: 'bad' })
  h.emit('session/event', s, {
    type: 'job/settled',
    data: {
      jobId: 'bad',
      toolCall: { callId: e.callId },
      owner: s.id,
      status: 'completed',
      detail: 'exit code: 22',
    },
  })
  run()
  h.emit('session/disposed', s)
  assert.deepEqual(
    (await h.load(download, s)).rows.map((r) => r.state),
    ['failed', 'cancelled', 'unverified', 'failed', 'interrupted'],
  )
})

test('同一个调用编号可跨对话并发，宿主意外重启时标记中断', async (t) => {
  const h = setup(t),
    a = h.session(),
    b = h.session()
  const start = (s, n) =>
    h.start(s, 'download_file', { url: link, path: n, totalBytes: 3 }, { callId: 'same' })
  const first = start(a, 'first.bin')
  start(b, 'second.bin')
  writeFileSync(path.join(dir, 'first.bin'), 'abc')
  h.finish(first)
  const restore = setup(t)
  assert.equal((await restore.load(download, a)).rows[0].state, 'done')
  assert.equal((await restore.load(download, b)).rows[0].state, 'interrupted')
  assert.equal((await h.load(download, b)).rows[0].state, 'running')
})
