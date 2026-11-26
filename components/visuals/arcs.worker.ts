/// <reference lib="webworker" />
/**
 * Draws the arc diagram's two heavy layers off the page's main thread, so painting
 * 65,000 arcs can never stall scrolling or input.
 */
import { ArcPainter, type PaintOptions, type View } from "./arcs-data"

type Message =
  | { type: "init"; base: OffscreenCanvas; highlight: OffscreenCanvas; url: string }
  | { type: "draw"; options: PaintOptions }
  | { type: "highlight"; book: number | null; options: PaintOptions }
  | { type: "list"; id: number; book: number; view: View }

const scope = self as unknown as DedicatedWorkerGlobalScope
let painter: ArcPainter | null = null
let ready = false
let lastDraw: PaintOptions | null = null
let lastHighlight: { book: number | null; options: PaintOptions } | null = null

scope.onmessage = (event: MessageEvent<Message>) => {
  const m = event.data
  switch (m.type) {
    case "init": {
      painter = new ArcPainter(m.base, m.highlight, (fn) => setTimeout(fn, 0), 30)
      fetch(m.url)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status))
          return r.arrayBuffer()
        })
        .then((buffer) => {
          const count = painter?.load(buffer) ?? 0
          ready = true
          scope.postMessage({ type: "ready", count })
          if (lastDraw) painter?.drawBase(lastDraw)
          if (lastHighlight) painter?.drawHighlight(lastHighlight.book, lastHighlight.options)
        })
        .catch(() => scope.postMessage({ type: "failed" }))
      break
    }
    case "draw":
      lastDraw = m.options
      if (ready) painter?.drawBase(m.options)
      break
    case "highlight":
      lastHighlight = { book: m.book, options: m.options }
      if (ready) painter?.drawHighlight(m.book, m.options)
      break
    case "list":
      scope.postMessage({ type: "list", id: m.id, ...(painter?.list(m.book, m.view) ?? { total: 0, top: [] }) })
      break
  }
}
