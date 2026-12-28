import { randomUUID } from 'node:crypto'
import { history, owners } from './history.js'
import { monitor } from './monitor.js'
import { cwdOf, downloads, snapshot, supported } from './commands.js'

export const inject = ['tools']
export const name = 'dsh-download-progress'

// Only accept an explicit size or a percentage printed by the transfer tool.
// curl uses rounded K/M/G sizes. Do not turn those into a fictitious exact byte count.
export function meter(row, text) {
  if (typeof text !== 'string') return
  for (const line of text.slice(-32768).split(/[\r\n]/)) {
    const len = line.match(/^\s*(?:Content-Length:\s*|Length:\s*|长度[：:]\s*)(\d+)\b/i)
    if (len && Number.isSafeInteger(+len[1]) && +len[1] > 0) row.total = +len[1]
    const curl = line.match(/^\s*\d+\s+(\S+)\s+(\d{1,3})\s+\S+\s+0\s+0\s+\S+\s+\S+\s+[\d:-]+/)
    if (curl && curl[1] === '0') continue
    if (curl && /^\d+$/.test(curl[1]) && Number.isSafeInteger(+curl[1])) row.total = +curl[1]
    const pct = line.match(/(?:^|\s|\()(\d{1,3}(?:\.\d+)?)%(?:\s|$|\))/)
    const n = Number(curl?.[2] ?? pct?.[1])
    if (n >= 0 && n <= 100) row.percent = n
  }
}

export function apply(ctx) {
  const saveRow = history(ctx, name)
  monitor(ctx, (exec) => {
    if (!supported(exec.name)) return
    const entries = downloads(exec, cwdOf(ctx, exec))
    if (!entries.length) return
    const ids = owners(ctx, exec.agent.session)
    function put(row, save) {
      for (const id of ids.keys())
        saveRow(id, id === exec.agent.session.id ? row : { ...row, child: true }, save)
    }
    const tasks = entries.map((info) => {
      const at = Date.now()
      const row = { ...info, at, id: randomUUID(), state: 'running', bytes: 0, speed: 0 }
      const before = snapshot(row.file)
      put(row)
      return { row, before, last: at, saved: at, dirty: false, changed: false }
    })
    return {
      output(text) {
        if (tasks.length !== 1) return
        const t = tasks[0]
        const old = [t.row.total, t.row.percent].join()
        meter(t.row, text)
        if (old !== [t.row.total, t.row.percent].join()) t.dirty = true
      },
      tick() {
        for (const t of tasks) {
          const { row, before } = t
          const now = Date.now()
          const current = snapshot(row.file)
          if (current && current.stamp !== before?.stamp) {
            // A resumed transfer may already have a large prefix. Exclude it from speed.
            const previous = t.changed ? row.bytes : Math.min(before?.size || 0, current.size)
            t.changed = true
            if (row.tool !== 'aria2c') {
              const speed = Math.max(
                0,
                Math.round(((current.size - previous) * 1000) / Math.max(now - t.last, 1)),
              )
              if (current.size !== row.bytes || speed !== row.speed) {
                row.bytes = current.size
                row.speed = speed
                t.dirty = true
              }
            }
          }
          t.last = now
          if (t.dirty) {
            const save = now - t.saved > 10000
            put(row, save)
            if (save) t.saved = now
            t.dirty = false
          }
        }
      },
      finish(state, value) {
        for (const { row, changed } of tasks) {
          row.end = Date.now()
          row.speed = 0
          const saved = snapshot(row.file)
          if (tasks.length === 1) meter(row, value?.stderr?.text)
          row.state = state
          if (saved && changed) row.bytes = saved.size
          if (state === 'done') {
            if (!saved || !changed || (row.total && row.bytes !== row.total)) row.state = 'unverified'
            else row.percent = 100
          } else if (tasks.length > 1 && saved && changed && state === 'failed') {
            // A compound command may fail after an earlier transfer has succeeded.
            row.state = 'unverified'
          }
          put(row)
        }
      },
    }
  })
}
