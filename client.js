window.__ModuleLoader__.load({
  id: 'dsh-download-progress',
  factory(require) {
    const React = require('react')
    const { createElement: h, useState, useEffect, useMemo } = React
    const name = 'dsh-download-progress'
    const css = ".dsh-download-progress { flex: 0 0 auto; display: flex; flex-direction: column; --ink: var(--dsw-alias-label-primary, inherit); --edge: var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 14%, transparent)); --accent: var(--dsw-alias-state-business-primary, #3578dc); color: var(--ink); font: normal 13px/1.55 system-ui, sans-serif; min-width: 0; width: calc(100% - var(--dsh-composer-side-clearance, 16px) - var(--dsh-composer-side-clearance, 16px)); max-width: var(--dsh-composer-card-max-width, 720px); margin: 0 auto; box-sizing: border-box; background: var(--dsw-alias-bg-layer-1, Canvas); border: 1px solid var(--edge); border-radius: 12px; overflow: hidden; font-variant-numeric: tabular-nums; } .dsh-download-progress * { box-sizing: border-box; } .dsh-download-progress .act-header, .dsh-download-progress summary { display: flex; align-items: center; gap: 8px; text-align: left; cursor: pointer; width: 100%; color: inherit; background: none; border: 0; padding: 7px 12px; font: inherit; } .dsh-download-progress .act-header:hover, .dsh-download-progress summary:hover { background: color-mix(in srgb, currentColor 5%, transparent); } .dsh-download-progress .act-header:focus-visible, .dsh-download-progress summary:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; } .dsh-download-progress .act-header svg { flex: none; } .dsh-download-progress .act-header svg:first-child { color: var(--accent); } .dsh-download-progress .act-header svg:last-child { opacity: 0.7; } .dsh-download-progress .act-header strong { white-space: nowrap; } .dsh-download-progress .act-meta { font-size: 12px; opacity: 0.72; overflow-wrap: anywhere; } .dsh-download-progress .act-spacer { flex: 1; } .dsh-download-progress .act-body { overflow: auto; overscroll-behavior: contain; max-height: min(25vh, 275px); border-top: 1px solid var(--edge); scrollbar-width: thin; } .dsh-download-progress .act-item { padding: 8px 13px; overflow-wrap: anywhere; user-select: text; } .dsh-download-progress .act-item + .act-item, .dsh-download-progress .act-body > details + details { border-top: 1px solid var(--edge); } .dsh-download-progress .act-line { display: flex; align-items: center; gap: 8px; min-width: 0; } .dsh-download-progress .act-line > b, .dsh-download-progress summary > b { flex: 1; min-width: 0; overflow-wrap: anywhere; font-weight: 550; } .dsh-download-progress .act-state { flex: none; color: var(--accent); font-size: 12px; } .dsh-download-progress [data-state='done'] .act-state { color: #188561; } .dsh-download-progress [data-state='failed'] .act-state { color: #cf4343; } .dsh-download-progress progress { width: 100%; appearance: none; height: 6px; display: block; accent-color: var(--accent); margin: 6px 0; border: 0; border-radius: 4px; overflow: hidden; } .dsh-download-progress progress::-webkit-progress-bar { background: var(--edge); border-radius: 4px; } .dsh-download-progress progress::-webkit-progress-value { background: var(--accent); border-radius: 4px; } .dsh-download-progress [data-state='done'] progress::-webkit-progress-value { background: #199469; } @keyframes activity-pending { to { background-position: -200% 0; } } .dsh-download-progress .act-header progress { width: 18%; max-width: 120px; } .dsh-download-progress summary::before { content: '›'; width: 10px; display: inline-block; font-size: 17px; line-height: 14px; text-align: center; opacity: 0.7; } .dsh-download-progress details[open] > summary::before { transform: rotate(90deg); } .dsh-download-progress details details { margin-left: 20px; border-left: 1px solid var(--edge); } .dsh-download-progress details details summary { padding-block: 4px; } .dsh-download-progress .act-event { display: flex; flex-wrap: wrap; gap: 8px; padding: 3px 12px 4px 30px; user-select: text; } .dsh-download-progress .act-event > span:last-child { margin-left: auto; } .dsh-download-progress .act-path { display: grid; grid-template-columns: 46px minmax(0, 1fr); font-size: 12px; line-height: 1.65; } .dsh-download-progress .act-path > span:first-child { opacity: 0.65; } .dsh-download-progress .act-item > .act-meta { padding-bottom: 5px; flex-wrap: wrap; gap: 2px; } .dsh-download-progress time { white-space: nowrap; } .dsh-download-progress .act-tools { display: flex; gap: 4px; align-items: center; padding: 6px 10px; } .dsh-download-progress .act-tools input, .dsh-download-progress .act-tools button { font: inherit; font-size: 12px; padding: 4px 8px; color: inherit; background: transparent; border: 1px solid transparent; border-radius: 6px; min-width: 0; } .dsh-download-progress .act-tools input { flex: 1; border-color: var(--edge); margin-right: 4px; user-select: text; } .dsh-download-progress .act-tools button { flex: none; cursor: pointer; } .dsh-download-progress .act-tools [aria-pressed='true'] { color: var(--accent); background: color-mix(in srgb, var(--accent) 11%, transparent); } .dsh-download-progress .act-body > .act-event { padding: 7px 12px; border-top: 1px solid var(--edge); opacity: 1; } .dsh-download-progress .act-body > .act-event > span:first-child { flex: 1 1 45%; overflow-wrap: anywhere; } .dsh-download-progress .act-body > .act-event > time, .dsh-download-progress .act-body > .act-event > span:last-child { opacity: 0.72; } .dsh-download-progress .act-event > span:last-child { min-width: 50px; text-align: right; } .dsh-download-progress .act-event:nth-child(even) { background: color-mix(in srgb, currentColor 3%, transparent); } .dsh-download-progress summary::-webkit-details-marker { display: none; } .dsh-download-progress summary::marker { content: ''; } .dsh-download-progress summary > .act-meta { max-width: 45%; text-align: right; } @media (max-width: 550px) { .dsh-download-progress .act-header, .dsh-download-progress summary { gap: 5px; padding-inline: 8px; } .dsh-download-progress .act-event { padding-left: 9px; gap: 4px; } .dsh-download-progress details details { margin-left: 12px; } .dsh-download-progress .act-tools { padding-inline: 6px; } .dsh-download-progress .act-header progress { max-width: 42px; } .dsh-download-progress .act-header .act-meta { font-size: 11px; } } @media (max-height: 600px) { .dsh-download-progress .act-body { max-height: 19vh; } .dsh-download-progress .act-header { padding-block: 4px; } } .dsh-download-progress .act-header[aria-expanded='true'] { background: color-mix(in srgb, var(--accent) 4%, transparent); } .dsh-download-progress .act-header[aria-expanded='true']:hover { background: color-mix(in srgb, var(--accent) 7%, transparent); } .dsh-download-progress progress:indeterminate { background: linear-gradient(90deg, var(--edge) 25%, var(--accent), var(--edge) 75%); background-size: 200% 100%; animation: activity-pending 1.7s linear infinite; } .dsh-download-progress progress:indeterminate::-webkit-progress-bar { background: transparent; animation: none; } @media (prefers-reduced-motion: reduce) { .dsh-download-progress progress:indeterminate { animation: none; } } .dsh-download-progress .act-path > span:last-child { overflow-wrap: anywhere; } .dsh-download-progress .act-body > details summary { user-select: none; } .dsh-download-progress .act-body > details summary:hover { color: var(--accent); } .dsh-download-progress .act-header > .act-meta { display: flex; align-items: center; min-width: 0; gap: 14px; white-space: nowrap; } .dsh-download-progress .act-header .act-last { min-width: 0; overflow: hidden; text-overflow: ellipsis; } .dsh-download-progress .act-header { container-type: inline-size; } @container (max-width:420px) { .dsh-download-progress .act-last { display: none; } .dsh-download-progress .act-header > .act-meta { white-space: normal; } } .dsh-download-progress details details[open] > summary { color: var(--accent); } .dsh-download-progress .act-tools { position: sticky; top: 0; z-index: 1; background: var(--dsw-alias-bg-layer-1, Canvas); border-bottom: 1px solid var(--edge); } .dsh-download-progress .act-body:has(details details[open]) { max-height: min(33vh, 330px); scroll-padding-top: 42px; } @media (max-height: 600px) { .dsh-download-progress .act-body:has(details details[open]) { max-height: 26vh; } } "
    const stamp = new Intl.DateTimeFormat('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })
    function time(t, precise = false) {
      const d = new Date(t)
      return stamp.format(d) + (precise ? '.' + String(d.getMilliseconds()).padStart(3, '0') : '')
    }
    function split(file) {
      const i = Math.max(file.lastIndexOf('/'), file.lastIndexOf('\\'))
      const drive = i === 2 && file[1] === ':'
      return [i < 0 ? '当前目录' : file.slice(0, drive ? i + 1 : i) || file[0], file.slice(i + 1)]
    }
    function useRecords(id) {
      const [data, set] = useState({ rows: [] })
      useEffect(() => {
        if (!id) return
        let stopped = false,
          busy = false,
          timer,
          rev = '',
          delay = 1150
        const records = new Map()
        const ctl = new AbortController()
        async function poll() {
          if (stopped || busy || document.hidden) return
          busy = true
          clearTimeout(timer)
          try {
            const q = new URLSearchParams({ session: id, rev })
            const r = await fetch('./api/' + name + '?' + q, { signal: ctl.signal, cache: 'no-store' })
            if (stopped) return
            if (r.status === 403) {
              set({ rows: [] })
              stopped = true
              return
            }
            if (!r.ok) throw Error()
            if (r.status !== 204) {
              const next = await r.json()
              if (stopped) return
              if (!next.delta) records.clear()
              for (const row of next.rows) records.set(row.id, row)
              const rows = [...records.values()]
              rev = next.rev
              delay = rows.some((x) => x.state === 'running') ? 470 : 1150
              set({ rows, warning: next.warning })
            }
          } catch {
            if (stopped) return
            rev = ''
            delay = 3500
            set((d) => ({ ...d, offline: true }))
          } finally {
            busy = false
            if (!stopped && !document.hidden) timer = setTimeout(poll, delay)
          }
        }
        document.addEventListener('visibilitychange', poll)
        poll()
        return () => {
          stopped = true
          ctl.abort()
          clearTimeout(timer)
          document.removeEventListener('visibilitychange', poll)
        }
      }, [id])
      return data
    }
    function icon(d, size = 16) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
        },
        h('path', { d }),
      )
    }
    function frame(data, title, detail, open, setOpen, body, mini) {
      return h(
        'section',
        { className: name, 'aria-label': title },
        h('style', null, css),
        h(
          'button',
          { type: 'button', className: 'act-header', onClick: () => setOpen(!open), 'aria-expanded': open },
          icon("M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"),
          h('strong', null, title),
          h('span', { className: 'act-meta' }, detail),
          mini,
          h('span', { className: 'act-spacer' }),
          data.warning && h('span', null, '历史读写异常'),
          data.offline && h('span', null, '正在重连'),
          icon(open ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6', 14),
        ),
        open && h('div', { className: 'act-body' }, body),
      )
    }
    function size(n) {
      let unit = 0
      while (n >= 1024 && unit < 4) {
        n /= 1024
        unit++
      }
      return (unit ? n.toFixed(1) : n) + ' ' + ['B', 'KB', 'MB', 'GB', 'TB'][unit]
    }
    const labels = {
      running: '下载中',
      done: '已完成',
      failed: '下载失败',
      cancelled: '已取消',
      interrupted: '已中断',
      unverified: '结果待确认',
    }
    function percent(r) {
      if (r.state === 'done') return 100
      if (r.total && r.bytes <= r.total) return Math.floor((r.bytes / r.total) * 1000) / 10
      return r.percent
    }
    function bar(r) {
      const value = percent(r)
      if (value == null && r.state !== 'running') return null
      return h('progress', { max: 100, value, 'aria-label': '下载进度' })
    }
    function row(r) {
      const [folder, file] = r.file ? split(r.file) : ['暂未解析到目标路径', split(r.url)[1]]
      const pct = percent(r)
      const stats = [
        r.tool === 'aria2c' && r.state === 'running'
          ? '分段下载'
          : size(r.bytes) + (r.total ? ' / ' + size(r.total) : ''),
      ]
      if (r.state === 'running') {
        if (r.speed) stats.push(size(r.speed) + '/s')
        if (pct == null) stats.push('总大小未知')
        if (r.speed && r.total > r.bytes) stats.push('约剩 ' + Math.ceil((r.total - r.bytes) / r.speed) + ' 秒')
      } else if (r.end) stats.push('用时 ' + ((r.end - r.at) / 1000).toFixed(1) + ' 秒')
      return h(
        'article',
        { className: 'act-item', key: r.id, 'data-state': r.state },
        h(
          'div',
          { className: 'act-line' },
          h('b', { title: r.file }, file || '下载文件'),
          h('span', { className: 'act-state' }, labels[r.state], pct == null ? '' : ' · ' + pct + '%'),
        ),
        bar(r),
        h(
          'div',
          { className: 'act-line act-meta' },
          stats.join(' · '),
          h('span', { className: 'act-spacer' }),
          h('time', { title: '开始时间' }, time(r.at)),
        ),
        h('div', { className: 'act-path' }, h('span', null, '保存到'), h('span', null, folder)),
        h(
          'div',
          { className: 'act-path' },
          h('span', null, '来源'),
          h('span', null, r.url, ' · ', r.tool, r.child ? ' · 子任务' : ''),
        ),
      )
    }
    const Download = React.memo(({ entry }) => row(entry))
    function Panel({ id }) {
      const data = useRecords(id)
      const [manual, toggle] = useState()
      const list = useMemo(
        () =>
          [...data.rows].reverse().sort((a, b) => Number(b.state === 'running') - Number(a.state === 'running')),
        [data.rows],
      )
      if (!list.length) return null
      const active = list.filter((x) => x.state === 'running')
      const first = list[0]
      const open = manual?.id === first.id ? manual.open : active.length > 0
      const detail =
        (active.length ? active.length + ' 项进行中' : labels[first.state]) + ' · 共 ' + list.length + ' 项'
      return frame(
        data,
        '下载记录',
        detail,
        open,
        (next) => toggle({ id: first.id, open: next }),
        open && list.map((entry) => h(Download, { key: entry.id, entry })),
        !open && active.length ? bar(first) : null,
      )
    }
    function Dock({ activitySession }) {
      return h(Panel, { key: activitySession, id: activitySession })
    }
    function apply(ctx) {
      ctx.slots.inject('conversation.input.dock', () =>
        ctx.slots.register(
          {
            name: 'conversation.input.dock',
            id: name,
            order: 6,
            inject: (sessionId) => ({ activitySession: sessionId }),
          },
          Dock,
        ),
      )
    }
    return { apply, inject: ['slots'] }
  },
})
