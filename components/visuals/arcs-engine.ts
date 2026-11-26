/**
 * Runs the arc diagram's painter in a worker where the browser can hand a canvas to
 * one, and on the page otherwise. A canvas can be handed over only once, so engines
 * are kept per canvas and released a tick after unmount, which lets React's
 * development double-mount pick the same engine back up.
 */
import { ArcPainter, type BookList, type PaintOptions, type View } from "./arcs-data"

interface Handlers {
  onReady: (count: number) => void
  onFail: () => void
}

export interface ArcEngine {
  draw(options: PaintOptions): void
  highlight(book: number | null, options: PaintOptions): void
  list(book: number, view: View): Promise<BookList>
}

interface Entry {
  engine: ArcEngine
  handlers: Handlers
  ready: number | null
  failed: boolean
  dispose: () => void
  timer?: ReturnType<typeof setTimeout>
}

const engines = new WeakMap<HTMLCanvasElement, Entry>()

function workerEntry(base: HTMLCanvasElement, highlight: HTMLCanvasElement, url: string): Entry {
  const worker = new Worker(new URL("./arcs.worker.ts", import.meta.url))
  const pending = new Map<number, (list: BookList) => void>()
  let nextId = 0
  const baseOff = base.transferControlToOffscreen()
  const highlightOff = highlight.transferControlToOffscreen()
  worker.postMessage({ type: "init", base: baseOff, highlight: highlightOff, url }, [baseOff, highlightOff])
  const entry: Entry = {
    handlers: { onReady: () => undefined, onFail: () => undefined },
    ready: null,
    failed: false,
    dispose: () => worker.terminate(),
    engine: {
      draw: (options) => worker.postMessage({ type: "draw", options }),
      highlight: (book, options) => worker.postMessage({ type: "highlight", book, options }),
      list: (book, view) =>
        new Promise((resolve) => {
          const id = nextId++
          pending.set(id, resolve)
          worker.postMessage({ type: "list", id, book, view })
        }),
    },
  }
  worker.onmessage = (e: MessageEvent) => {
    const m = e.data as { type: string; id?: number; count?: number; total?: number; top?: BookList["top"] }
    if (m.type === "ready") {
      entry.ready = m.count ?? 0
      entry.handlers.onReady(entry.ready)
    } else if (m.type === "failed") {
      entry.failed = true
      entry.handlers.onFail()
    } else if (m.type === "list" && m.id !== undefined) {
      pending.get(m.id)?.({ total: m.total ?? 0, top: m.top ?? [] })
      pending.delete(m.id)
    }
  }
  return entry
}

function pageEntry(base: HTMLCanvasElement, highlight: HTMLCanvasElement, url: string): Entry {
  const painter = new ArcPainter(base, highlight, (fn) => requestAnimationFrame(fn), 8)
  let ready = false
  let lastDraw: PaintOptions | null = null
  let lastHighlight: [number | null, PaintOptions] | null = null
  const entry: Entry = {
    handlers: { onReady: () => undefined, onFail: () => undefined },
    ready: null,
    failed: false,
    dispose: () => undefined,
    engine: {
      draw: (options) => {
        lastDraw = options
        if (ready) painter.drawBase(options)
      },
      highlight: (book, options) => {
        lastHighlight = [book, options]
        if (ready) painter.drawHighlight(book, options)
      },
      list: (book, view) => Promise.resolve(painter.list(book, view)),
    },
  }
  fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status))
      return r.arrayBuffer()
    })
    .then((buffer) => {
      entry.ready = painter.load(buffer)
      ready = true
      entry.handlers.onReady(entry.ready)
      if (lastDraw) painter.drawBase(lastDraw)
      if (lastHighlight) painter.drawHighlight(...lastHighlight)
    })
    .catch(() => {
      entry.failed = true
      entry.handlers.onFail()
    })
  return entry
}

export function acquireEngine(base: HTMLCanvasElement, highlight: HTMLCanvasElement, url: string, handlers: Handlers): ArcEngine {
  let entry = engines.get(base)
  if (entry) {
    clearTimeout(entry.timer)
  } else {
    const canWork = typeof Worker !== "undefined" && "transferControlToOffscreen" in HTMLCanvasElement.prototype
    entry = canWork ? workerEntry(base, highlight, url) : pageEntry(base, highlight, url)
    engines.set(base, entry)
  }
  entry.handlers = handlers
  if (entry.ready !== null) handlers.onReady(entry.ready)
  if (entry.failed) handlers.onFail()
  return entry.engine
}

export function releaseEngine(base: HTMLCanvasElement) {
  const entry = engines.get(base)
  if (!entry) return
  entry.handlers = { onReady: () => undefined, onFail: () => undefined }
  entry.timer = setTimeout(() => {
    entry.dispose()
    engines.delete(base)
  }, 0)
}
