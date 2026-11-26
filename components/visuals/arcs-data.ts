/**
 * Shared by the arc diagram and its worker: the chapter index, the decoded links, and
 * the painter that draws the faint full set and a selected book's links.
 */
import INDEX from "@/visuals/data/bible-index.json"

export const { names: NAMES, chapters: CHAPTERS } = INDEX as { names: string[]; chapters: number[][] }
export const FIRST_NT_BOOK = 39
export const CHAPTER_COUNT = CHAPTERS.reduce((n, c) => n + c.length, 0)
const RECORD = 6
/** Arcs are coloured by span in this many bands, one path per band. */
const BANDS = 24

/* verse id -> chapter ordinal, built once */
export const BOOK_START: number[] = []
export const VERSE_CHAPTER = (() => {
  const total = CHAPTERS.flat().reduce((a, b) => a + b, 0)
  const out = new Uint16Array(total)
  let verse = 0
  let chapter = 0
  CHAPTERS.forEach((chs) => {
    BOOK_START.push(chapter)
    chs.forEach((count) => {
      out.fill(chapter, verse, verse + count)
      verse += count
      chapter++
    })
  })
  return out
})()
export const CHAPTER_BOOK = (() => {
  const out = new Uint8Array(CHAPTER_COUNT)
  CHAPTERS.forEach((chs, b) => out.fill(b, BOOK_START[b], BOOK_START[b] + chs.length))
  return out
})()

/* Span of the link -> colour: short green, middling red and pink, long blue and violet. */
export const HUE_STOPS: ReadonlyArray<readonly [number, number]> = [[0, 125], [0.2, 40], [0.4, -15], [0.6, -60], [0.8, -130], [1, -170]]
function hueFor(span: number) {
  for (let i = 1; i < HUE_STOPS.length; i++) {
    const [x1, h1] = HUE_STOPS[i]
    if (span <= x1) {
      const [x0, h0] = HUE_STOPS[i - 1]
      return h0 + ((span - x0) / (x1 - x0)) * (h1 - h0)
    }
  }
  return HUE_STOPS[HUE_STOPS.length - 1][1]
}
const bandHue = (b: number) => hueFor((b + 0.5) / BANDS)

const BASELINE_RATIO = 0.5
const LABEL_SPACE = 78
export const BAR_SPACE = 16

export function layout(width: number) {
  const baseline = Math.round(width * BASELINE_RATIO) + 4
  return { baseline, height: baseline + BAR_SPACE + LABEL_SPACE, x: (ch: number) => ((ch + 0.5) / CHAPTER_COUNT) * width }
}

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D
type AnyCanvas = HTMLCanvasElement | OffscreenCanvas

export function traceArc(ctx: Ctx, x1: number, x2: number, baseline: number) {
  const r = Math.max(Math.abs(x2 - x1) / 2, 0.5)
  const cx = (x1 + x2) / 2
  // Start each arc as its own subpath, so batched arcs are not joined by stray lines.
  ctx.moveTo(cx - r, baseline)
  ctx.ellipse(cx, baseline, r, r, 0, Math.PI, 2 * Math.PI)
}

/** Sizes the canvas only when its size changes, otherwise just clears it. */
export function prepare(canvas: AnyCanvas, width: number, height: number, dpr: number): Ctx {
  const w = Math.round(width * dpr)
  const h = Math.round(height * dpr)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  const ctx = canvas.getContext("2d") as Ctx
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, w, h)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return ctx
}

export type View = "all" | "ot-nt" | "curated"

/** The links decoded once into flat arrays, sorted by colour band, with each book's links indexed. */
interface Prepared {
  readonly count: number
  readonly verseA: Uint16Array
  readonly verseB: Uint16Array
  readonly votes: Uint16Array
  readonly c1: Uint16Array
  readonly c2: Uint16Array
  readonly band: Uint8Array
  readonly otToNt: Uint8Array
  readonly byBand: Uint32Array
  readonly byBook: ReadonlyArray<Uint32Array>
}

function prepareLinks(view: DataView): Prepared {
  const count = view.byteLength / RECORD
  const verseA = new Uint16Array(count)
  const verseB = new Uint16Array(count)
  const votes = new Uint16Array(count)
  const c1 = new Uint16Array(count)
  const c2 = new Uint16Array(count)
  const band = new Uint8Array(count)
  const otToNt = new Uint8Array(count)
  const perBook: number[][] = CHAPTERS.map(() => [])
  for (let i = 0; i < count; i++) {
    const a = view.getUint16(i * RECORD, true)
    const b = view.getUint16(i * RECORD + 2, true)
    verseA[i] = a
    verseB[i] = b
    votes[i] = view.getUint16(i * RECORD + 4, true)
    const ca = VERSE_CHAPTER[a]
    const cb = VERSE_CHAPTER[b]
    c1[i] = ca
    c2[i] = cb
    band[i] = Math.min(BANDS - 1, Math.floor((Math.abs(cb - ca) / CHAPTER_COUNT) * BANDS))
    const ba = CHAPTER_BOOK[ca]
    const bb = CHAPTER_BOOK[cb]
    otToNt[i] = ba < FIRST_NT_BOOK && bb >= FIRST_NT_BOOK ? 1 : 0
    perBook[ba].push(i)
    if (bb !== ba) perBook[bb].push(i)
  }
  // Counting sort by band: one pass to size the bands, one to place the records.
  const offsets = new Uint32Array(BANDS + 1)
  for (let i = 0; i < count; i++) offsets[band[i] + 1]++
  for (let b = 0; b < BANDS; b++) offsets[b + 1] += offsets[b]
  const byBand = new Uint32Array(count)
  for (let i = 0; i < count; i++) byBand[offsets[band[i]]++] = i
  return { count, verseA, verseB, votes, c1, c2, band, otToNt, byBand, byBook: perBook.map((l) => Uint32Array.from(l)) }
}

export interface PaintOptions {
  readonly width: number
  readonly dpr: number
  readonly view: View
  readonly dark: boolean
}

export interface BookList {
  readonly total: number
  readonly top: ReadonlyArray<readonly [number, number, number]>
}

/**
 * Draws onto two canvases, in the worker or, where workers cannot draw, on the page.
 * Each draw is split into slices of at most `budget` ms and abandoned if a newer
 * draw starts, so a change of view or book never queues up stale work.
 */
export class ArcPainter {
  private data: Prepared | null = null
  private generation = { base: 0, highlight: 0 }

  constructor(
    private readonly base: AnyCanvas,
    private readonly highlight: AnyCanvas,
    private readonly schedule: (fn: () => void) => void,
    private readonly budget: number,
  ) {}

  load(buffer: ArrayBuffer) {
    this.data = prepareLinks(new DataView(buffer))
    return this.data.count
  }

  private paint(layer: "base" | "highlight", order: ArrayLike<number>, o: PaintOptions, style: (band: number) => string, lineWidth: number) {
    const data = this.data
    if (!data) return
    const gen = ++this.generation[layer]
    const { baseline, height, x } = layout(o.width)
    const ctx = prepare(layer === "base" ? this.base : this.highlight, o.width, height, o.dpr)
    ctx.lineWidth = lineWidth
    let k = 0
    const step = () => {
      if (gen !== this.generation[layer]) return
      const stop = performance.now() + this.budget
      while (k < order.length && performance.now() < stop) {
        const band = data.band[order[k]]
        ctx.strokeStyle = style(band)
        ctx.beginPath()
        let n = 0
        while (k < order.length && n < 400) {
          const i = order[k]
          if (data.band[i] !== band) break
          k++
          if (o.view === "ot-nt" && data.otToNt[i] !== 1) continue
          traceArc(ctx, x(data.c1[i]), x(data.c2[i]), baseline)
          n++
        }
        ctx.stroke()
      }
      if (k < order.length) this.schedule(step)
    }
    step()
  }

  /** Every link in the view, faint. */
  drawBase(o: PaintOptions) {
    if (!this.data) return
    const alpha = o.dark ? 0.07 : o.view === "ot-nt" ? 0.09 : 0.055
    // The faint layer looks the same at standard resolution and costs a quarter of the pixels.
    this.paint("base", this.data.byBand, { ...o, dpr: Math.min(o.dpr, 1) }, (b) => `hsla(${bandHue(b)},75%,${o.dark ? 62 : 45}%,${alpha})`, 0.6)
  }

  /** One book's links, stronger; null clears the layer. */
  drawHighlight(book: number | null, o: PaintOptions) {
    if (!this.data) return
    if (book === null || o.view === "curated") {
      this.generation.highlight++
      prepare(this.highlight, o.width, layout(o.width).height, o.dpr)
      return
    }
    const band = this.data.band
    const order = Uint32Array.from(this.data.byBook[book]).sort((a, b) => band[a] - band[b])
    this.paint("highlight", order, o, (b) => `hsla(${bandHue(b)},85%,${o.dark ? 65 : 40}%,0.42)`, 0.9)
  }

  /** The strongest links touching a book, for the list under the chart. */
  list(book: number, view: View): BookList {
    const data = this.data
    if (!data) return { total: 0, top: [] }
    const out: Array<readonly [number, number, number]> = []
    for (const i of data.byBook[book]) if (view !== "ot-nt" || data.otToNt[i] === 1) out.push([data.verseA[i], data.verseB[i], data.votes[i]])
    out.sort((a, b) => b[2] - a[2])
    return { total: out.length, top: out.slice(0, 40) }
  }
}
