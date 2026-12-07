"use client"

import * as React from "react"

/**
 * ValeWaitlistFooter
 *
 * A closing section that ends the page in a painted highland valley. A hiker
 * stands on a stone path looking out over the meadows, and the whole scene
 * dissolves into the page through soft, cloudy edges. Those edges are a mask,
 * not a white overlay, so the valley melts into any page colour, dark included.
 *
 * Theme-matched to Warm-Earth Obsidian (#0D0B0A) + Electric Tangerine (#FF5A1F)
 * + Warm Alabaster (#F6EFE2).
 */

export type ValeLink = { label: string; href: string }

export type ValeWaitlistFooterProps = {
  /** Any definite CSS length. The scene and cards size themselves to it. */
  height?: number | string
  /** Name used in the default copy and the mark's accessible label. */
  brand?: string
  /** Replaces the default mark (a small mountain-and-path disc). */
  mark?: React.ReactNode
  headline?: string
  subline?: string
  cta?: string
  placeholder?: string
  submitLabel?: string
  /** Replace the headline and subline once someone has joined. */
  doneHeadline?: string
  /** What the filled pill says once someone has joined. */
  doneLabel?: string
  doneSubline?: string
  contactTitle?: string
  contactLine?: string
  /** Two links for the contact strip. */
  links?: [ValeLink, ValeLink]
  /** Called with the address. Throw or reject to show an error under the field. */
  onJoin?: (email: string) => void | Promise<void>
  /** Override any of the painted layers (absolute URLs). */
  art?: Partial<typeof ART>
  className?: string
}

export const SITE = "https://kedhar-components.pages.dev/vale-waitlist-footer/"

export const ART = {
  sky: "sky.webp",
  land: "land.webp",
  hiker: { src: "hiker.webp", w: 277, h: 720, x: 0.488, y: 0.86, hh: 0.2 },
  tufts: [
    { src: "tuft-0.webp", w: 425, h: 371, x: 0.1, y: 0.99, hh: 0.27, d: 0 },
    { src: "tuft-5.webp", w: 433, h: 325, x: 0.9, y: 0.99, hh: 0.25, d: 1.3 },
    { src: "tuft-1.webp", w: 415, h: 331, x: 0.31, y: 0.93, hh: 0.12, d: 2.1 },
    { src: "tuft-2.webp", w: 426, h: 370, x: 0.585, y: 0.885, hh: 0.085, d: 0.6 },
  ],
}

// Warm-Earth Obsidian + Electric Tangerine palette tokens
const INK = "#FF5A1F"
const CARD_TEXT = "#F6EFE2"
const CARD_MUTED = "#A89E93"
const ERR = "#FF4D4F"

// #region form
export type JoinPhase = "idle" | "open" | "sending" | "done"

export function isEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v.trim())
}

export function submitStep(phase: JoinPhase, value: string): { phase: JoinPhase; error: string; send: boolean } {
  if (phase === "idle") return { phase: "open", error: "", send: false }
  if (phase !== "open") return { phase, error: "", send: false }
  const v = value.trim()
  if (!v) return { phase: "open", error: "Add your email to continue.", send: false }
  if (!isEmail(v)) return { phase: "open", error: "That doesn't look like an email, try name@domain.com.", send: false }
  return { phase: "sending", error: "", send: true }
}

export function maskEmail(v: string): string {
  const [user, domain] = v.trim().split("@")
  if (!domain) return v
  const u = user.length <= 2 ? user[0] + "•" : user[0] + "•••" + user[user.length - 1]
  return u + "@" + domain
}
// #endregion

const CSS =
  ".vwf-root{position:relative;width:100%;overflow:hidden;container-type:size;isolation:isolate;font-family:'Geist',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:var(--vwf-text);-webkit-font-smoothing:antialiased}" +
  ".vwf-root *{box-sizing:border-box}" +
  ".vwf-root img{max-width:none;display:block;user-select:none;-webkit-user-drag:none;pointer-events:none}" +
  ".vwf-scene{--vwf-top:10;--vwf-feet:.84;--vwf-hs:1;position:absolute;left:50%;top:calc(var(--vwf-top)*1cqh);bottom:0;width:min(100cqw,calc((100cqh - var(--vwf-top)*1cqh)*2));transform:translateX(-50%);container-type:size;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;filter:sepia(0.28) hue-rotate(-14deg) saturate(1.18) brightness(0.72) contrast(1.08)}" +
  ".vwf-build{position:absolute;inset:0;opacity:0;transform:translateY(18px) scale(1.03);filter:blur(6px);transition:opacity 1.2s cubic-bezier(.22,.7,.2,1),transform 1.6s cubic-bezier(.22,.7,.2,1),filter 1.2s cubic-bezier(.22,.7,.2,1)}" +
  ".vwf-root[data-in] .vwf-build{opacity:1;transform:none;filter:none}" +
  ".vwf-canvas{position:absolute;left:50%;width:max(100cqw,150cqh);aspect-ratio:3/2;top:max(calc(var(--vwf-feet)*100cqh - max(57.333cqw,86cqh)),calc(9cqh - max(20cqw,30cqh)));transform:translateX(-50%)}" +
  ".vwf-par{position:absolute;inset:0;will-change:transform}" +
  ".vwf-sky{transform:translate3d(calc(var(--vx,0)*-5px),calc(var(--vy,0)*-3px),0)}" +
  ".vwf-land{transform:translate3d(calc(var(--vx,0)*-11px),calc(var(--vy,0)*-6px),0)}" +
  ".vwf-hikerpar{transform:translate3d(calc(var(--vx,0)*-19px),calc(var(--vy,0)*-9px),0)}" +
  ".vwf-grass{transform:translate3d(calc(var(--vx,0)*-30px),calc(var(--vy,0)*-12px),0)}" +
  ".vwf-skyimg{position:absolute;left:-10%;top:-4%;width:120%;height:74%;object-fit:cover;object-position:50% 70%;animation:vwf-drift 46s ease-in-out infinite alternate}" +
  ".vwf-landimg{position:absolute;left:-2%;top:-2%;width:104%;height:104%;object-fit:cover}" +
  ".vwf-mist{position:absolute;left:8%;top:30%;width:70%;height:16%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,90,31,.24),rgba(255,90,31,0));filter:blur(10px);animation:vwf-mist 28s ease-in-out infinite alternate}" +
  ".vwf-mist.vwf-m2{left:40%;top:38%;width:56%;height:10%;opacity:.7;animation-duration:36s;animation-direction:alternate-reverse}" +
  ".vwf-cut{position:absolute;transform:translate(-50%,-100%)}" +
  ".vwf-cut img{width:100%;height:100%}" +
  ".vwf-hiker{opacity:0;transition:opacity 1s ease .55s}" +
  ".vwf-root[data-in] .vwf-hiker{opacity:1}" +
  ".vwf-hikerin{position:absolute;inset:0;transform:translateY(10%);transition:transform 1.4s cubic-bezier(.22,.7,.2,1) .55s}" +
  ".vwf-root[data-in] .vwf-hikerin{transform:none}" +
  ".vwf-shadow{position:absolute;left:8%;right:-20%;bottom:-3%;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgba(13,11,10,.65),rgba(13,11,10,0));transform:translateX(6%)}" +
  ".vwf-tuft img{transform-origin:50% 100%;animation:vwf-sway 5.5s ease-in-out infinite alternate}" +
  "@keyframes vwf-drift{from{transform:translateX(-3%)}to{transform:translateX(3%)}}" +
  "@keyframes vwf-mist{from{transform:translateX(-6%)}to{transform:translateX(8%)}}" +
  "@keyframes vwf-sway{from{transform:rotate(-1.6deg) skewX(-1deg)}to{transform:rotate(1.8deg) skewX(1.2deg)}}" +
  // Frosted Dark Obsidian Cards matching site theme
  ".vwf-stack{position:absolute;left:50%;top:42%;width:min(calc(100% - 32px),540px);transform:translate(-50%,-50%);display:grid;gap:12px;z-index:2}" +
  ".vwf-card{position:relative;border-radius:16px;background:linear-gradient(rgba(21,18,16,.86),rgba(13,11,10,.82));-webkit-backdrop-filter:blur(16px) saturate(1.2);backdrop-filter:blur(16px) saturate(1.2);border:1px solid rgba(255,90,31,.38);box-shadow:0 1px 0 rgba(246,239,226,.08) inset,0 20px 44px -18px rgba(0,0,0,.75);opacity:0;transform:translateY(16px);transition:opacity .8s cubic-bezier(.22,.7,.2,1),transform 1s cubic-bezier(.22,.7,.2,1)}" +
  ".vwf-root[data-in] .vwf-card{opacity:1;transform:none}" +
  ".vwf-root[data-in] .vwf-card.vwf-c1{transition-delay:.3s}" +
  ".vwf-root[data-in] .vwf-card.vwf-c2{transition-delay:.62s}" +
  ".vwf-c1{padding:24px 22px 22px;display:grid;justify-items:center;text-align:center}" +
  ".vwf-mark{width:40px;height:40px;color:var(--vwf-ink)}" +
  ".vwf-mark svg{width:100%;height:100%;display:block}" +
  ".vwf-h{margin:12px 0 0;font-family:'Space Grotesk',sans-serif;font-size:22px;line-height:1.2;font-weight:700;letter-spacing:-.015em;color:var(--vwf-text)}" +
  ".vwf-top{display:contents}" +
  ".vwf-swap{display:grid;margin-top:8px;min-height:20px}" +
  ".vwf-swap>p{grid-area:1/1;margin:0;font-size:14px;line-height:1.45;color:var(--vwf-muted);transition:opacity .3s ease .24s,transform .5s cubic-bezier(.22,.7,.2,1) .24s}" +
  ".vwf-swap>p[data-off]{opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .18s ease,transform .3s ease}" +
  ".vwf-hswap{display:grid}" +
  ".vwf-hswap>span{grid-area:1/1;transition:opacity .3s ease .24s,transform .5s cubic-bezier(.22,.7,.2,1) .24s}" +
  ".vwf-hswap>span[data-off]{opacity:0;transform:translateY(-6px);transition:opacity .18s ease,transform .3s ease}" +
  ".vwf-hswap>span.vwf-hdone[data-off]{transform:translateY(6px)}" +
  ".vwf-swap>p.vwf-donep[data-off],.vwf-swap>p.vwf-errp[data-off]{transform:translateY(6px)}" +
  ".vwf-swap>p.vwf-errp{color:var(--vwf-err)}" +
  ".vwf-form{width:100%;margin-top:16px}" +
  ".vwf-join{position:relative;height:44px;border-radius:999px;background:#0D0B0A;box-shadow:0 0 0 1px rgba(246,239,226,.18) inset;transition:box-shadow .3s ease}" +
  ".vwf-join[data-err]{box-shadow:0 0 0 1.5px var(--vwf-err) inset}" +
  ".vwf-join:focus-within{box-shadow:0 0 0 1.5px var(--vwf-ink) inset,0 0 0 4px rgba(255,90,31,.18)}" +
  ".vwf-join[data-err]:focus-within{box-shadow:0 0 0 1.5px var(--vwf-err) inset,0 0 0 4px rgba(255,77,79,.16)}" +
  ".vwf-input{position:absolute;left:0;top:0;bottom:0;width:calc(100% - 104px);padding:0 10px 0 20px;border:0;outline:0;background:transparent;font:inherit;font-size:14px;color:var(--vwf-text);border-radius:999px;opacity:0;transform:translateX(-8px);transition:opacity .3s ease,transform .5s cubic-bezier(.22,.7,.2,1)}" +
  ".vwf-input::placeholder{color:#7C7267}" +
  ".vwf-join[data-phase=open] .vwf-input,.vwf-join[data-phase=sending] .vwf-input{opacity:1;transform:none;transition-delay:.22s}" +
  ".vwf-ink{position:absolute;top:0;right:0;bottom:0;width:100%;border:0;border-radius:999px;background:var(--vwf-ink);color:#0D0B0A;font-family:'Geist Mono',monospace;font-size:12.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;display:grid;place-items:center;padding:0;transition:width .62s cubic-bezier(.65,0,.25,1),top .62s cubic-bezier(.65,0,.25,1),right .62s cubic-bezier(.65,0,.25,1),bottom .62s cubic-bezier(.65,0,.25,1),background .3s ease}" +
  ".vwf-ink:hover{background:#FF7847}" +
  ".vwf-ink:focus-visible{outline:2px solid var(--vwf-ink);outline-offset:3px}" +
  ".vwf-join[data-phase=open] .vwf-ink,.vwf-join[data-phase=sending] .vwf-ink{top:4px;right:4px;bottom:4px;width:96px}" +
  ".vwf-join[data-phase=done] .vwf-ink{cursor:default;background:#39d353;color:#0D0B0A}" +
  ".vwf-lab{grid-area:1/1;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;transition:opacity .22s ease,transform .4s cubic-bezier(.22,.7,.2,1)}" +
  ".vwf-lab[data-off]{opacity:0;transform:translateY(5px);transition-delay:0s}" +
  ".vwf-lab:not([data-off]){transition-delay:.36s}" +
  ".vwf-lab svg{width:16px;height:16px;flex:none}" +
  ".vwf-spin{width:16px;height:16px;border-radius:50%;border:2px solid rgba(13,11,10,.3);border-top-color:#0D0B0A;animation:vwf-spin .8s linear infinite}" +
  ".vwf-tick path{stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .5s ease .5s}" +
  ".vwf-join[data-phase=done] .vwf-tick path{stroke-dashoffset:0}" +
  "@keyframes vwf-spin{to{transform:rotate(1turn)}}" +
  ".vwf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  ".vwf-c2{padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px}" +
  ".vwf-ct{min-width:0}" +
  ".vwf-ct b{display:block;font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:700;color:var(--vwf-text);line-height:1.35}" +
  ".vwf-ct span{display:block;font-size:13px;color:var(--vwf-muted);line-height:1.4;margin-top:2px}" +
  ".vwf-links{display:flex;gap:8px;flex:none}" +
  ".vwf-link{display:inline-flex;align-items:center;justify-content:center;height:36px;padding:0 16px;border-radius:999px;background:#0D0B0A;border:1px solid rgba(255,90,31,.45);color:#F6EFE2;font-family:'Geist Mono',monospace;font-size:12px;font-weight:600;text-decoration:none;white-space:nowrap;transition:transform .35s cubic-bezier(.22,.7,.2,1),border-color .25s ease,background .25s ease}" +
  ".vwf-link:hover{transform:translateY(-1px);border-color:#FF5A1F;background:#FF5A1F;color:#0D0B0A}" +
  ".vwf-link:focus-visible{outline:2px solid var(--vwf-ink);outline-offset:2px}" +
  "@container (max-height:560px){.vwf-scene{--vwf-top:10;--vwf-feet:.9}.vwf-stack{top:44px;transform:translateX(-50%)}.vwf-c1{padding:16px 18px 16px}.vwf-top{display:flex;align-items:center;justify-content:center;gap:10px}.vwf-mark{width:28px;height:28px}.vwf-h{margin:0;font-size:19px}.vwf-swap{margin-top:5px}.vwf-swap>p{font-size:13.5px}.vwf-form{margin-top:12px}.vwf-join{height:42px}.vwf-c2{padding:12px 18px}.vwf-stack{gap:8px}}" +
  "@container (max-width:640px){.vwf-c2{flex-direction:column;align-items:stretch;gap:12px;padding:16px}.vwf-links>a{flex:1}.vwf-h{font-size:19px}}" +
  "@container (max-height:560px) and (max-width:640px){.vwf-scene{--vwf-hs:.8}.vwf-stack{top:14px}.vwf-c2{padding:12px 14px;gap:9px}.vwf-link{height:34px}}" +
  "@media (prefers-reduced-motion:reduce){.vwf-skyimg,.vwf-mist,.vwf-tuft img,.vwf-spin{animation:none}.vwf-build,.vwf-card,.vwf-hikerin,.vwf-hiker{transform:none;filter:none;transition:opacity .4s ease}.vwf-ink,.vwf-input,.vwf-lab,.vwf-swap>p,.vwf-hswap>span{transition:opacity .2s ease}}"

export function maskFor(aspect: number): string {
  const H = 600
  const W = Math.round(Math.min(2400, Math.max(300, H * aspect)) / 50) * 50
  const sx = Math.max(52, W * 0.075)
  const push = Math.round(Math.min(140, W * 0.2))
  const blur = Math.round(Math.min(19, W * 0.045))
  const rx = Math.min(200, Math.min(W, H) * 0.3)
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + W + " " + H + "' preserveAspectRatio='none'>" +
    "<filter id='f' x='-30%' y='-30%' width='160%' height='160%'>" +
    "<feTurbulence type='fractalNoise' baseFrequency='0.013' numOctaves='4' seed='11'/>" +
    "<feDisplacementMap in='SourceGraphic' scale='" + push + "' xChannelSelector='R' yChannelSelector='G'/>" +
    "<feGaussianBlur stdDeviation='" + blur + "'/></filter>" +
    "<rect x='" + sx + "' y='" + H * 0.175 + "' width='" + (W - 2 * sx) + "' height='" + H * 0.735 + "' rx='" + rx + "' fill='#fff' filter='url(#f)'/></svg>"
  return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\")"
}

function DefaultMark({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 40 40" role="img" aria-label={label}>
      <circle cx="20" cy="20" r="19" fill="currentColor" />
      <path d="M7.5 27.5 15 17l4 5 5.5-8 8 13.5" fill="none" stroke="#0D0B0A" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="27.5" cy="11.5" r="2.4" fill="#0D0B0A" />
      <path d="M20 33c1.2-2 .2-3.4 1.6-5.2" fill="none" stroke="#0D0B0A" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ValeWaitlistFooter({
  height = "100svh",
  brand = "Bhushan Poojary",
  mark,
  headline,
  subline,
  cta = "Start an enquiry",
  placeholder = "you@company.com",
  submitLabel = "Send",
  doneHeadline,
  doneSubline,
  doneLabel = "Sent",
  contactTitle = "Building something?",
  contactLine,
  links,
  onJoin,
  art,
  className,
}: ValeWaitlistFooterProps) {
  const A = { ...ART, ...art }
  const url = (p: string) => (/^(https?:|data:|\/)/.test(p) ? p : SITE + p)
  const h1 = headline ?? "Be first to the next drop"
  const sub = subline ?? "New components from " + brand + ", a day before they go public."
  const contact = contactLine ?? "Open for AI & Full-Stack engineering collaborations."
  const lk: [ValeLink, ValeLink] = links ?? [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bhushan-poojary-26a717296/" },
    { label: "Email " + brand, href: "mailto:bhushan.poojary2006@gmail.com" },
  ]

  const rootRef = React.useRef(null as HTMLElement | null)
  const inputRef = React.useRef(null as HTMLInputElement | null)
  const inkRef = React.useRef(null as HTMLButtonElement | null)
  const [inView, setInView] = React.useState(false)
  const [phase, setPhase] = React.useState("idle" as JoinPhase)
  const [value, setValue] = React.useState("")
  const [error, setError] = React.useState("")
  const [joined, setJoined] = React.useState("")
  const lastErr = React.useRef("")
  if (error) lastErr.current = error
  const [aspect, setAspect] = React.useState(2)
  const sceneRef = React.useRef(null as HTMLDivElement | null)
  const id = React.useId()

  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") return setInView(true)
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let raf = 0
    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    let w = 1
    let h = 1
    let top = 0
    let left = 0
    const tick = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      el.style.setProperty("--vx", x.toFixed(4))
      el.style.setProperty("--vy", y.toFixed(4))
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(tick) : 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const ro = new ResizeObserver((es) => {
      const r = es[0]?.contentRect
      if (r) {
        w = r.width || 1
        h = r.height || 1
      }
    })
    ro.observe(el)
    const so = new ResizeObserver((es) => {
      const r = es[0]?.contentRect
      if (r && r.height > 0) setAspect(Math.round((r.width / r.height) * 8) / 8)
    })
    if (sceneRef.current) so.observe(sceneRef.current)
    const move = (e: PointerEvent) => {
      if (mq.matches || e.pointerType === "touch") return
      const r = (e.currentTarget as HTMLElement).getClientRects()[0]
      if (r) {
        left = r.left
        top = r.top
        w = r.width || w
        h = r.height || h
      }
      tx = Math.max(-1, Math.min(1, ((e.clientX - left) / w) * 2 - 1))
      ty = Math.max(-1, Math.min(1, ((e.clientY - top) / h) * 2 - 1))
      kick()
    }
    const leave = () => {
      tx = 0
      ty = 0
      kick()
    }
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerleave", leave)
    return () => {
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerleave", leave)
      ro.disconnect()
      so.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  const open = phase === "open" || phase === "sending"

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    const step = submitStep(phase, value)
    setError(step.error)
    setPhase(step.phase)
    if (step.phase === "open" && phase === "idle") {
      window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 260)
      return
    }
    if (step.error) {
      inputRef.current?.focus({ preventScroll: true })
      return
    }
    if (!step.send) return
    const email = value.trim()
    try {
      await (onJoin ? onJoin(email) : new Promise((r) => setTimeout(r, 900)))
      setJoined(email)
      setPhase("done")
      window.setTimeout(() => inkRef.current?.focus({ preventScroll: true }), 50)
    } catch {
      setError("Couldn't send right now. Please try again.")
      setPhase("open")
      inputRef.current?.focus({ preventScroll: true })
    }
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && phase === "open") {
      setPhase("idle")
      setError("")
      inkRef.current?.focus({ preventScroll: true })
    }
  }

  const done = phase === "done"
  const mask = React.useMemo(() => maskFor(aspect), [aspect])
  const doneH = doneHeadline ?? "Message received!"
  const doneS = doneSubline ?? "Thanks! Bhushan will reply to " + maskEmail(joined || "you@company.com") + " soon."

  const cut = (c: { w: number; h: number; x: number; y: number; hh: number }, scale?: boolean) => ({
    left: c.x * 100 + "%",
    top: c.y * 100 + "%",
    height: scale ? "calc(" + c.hh * 100 + "% * var(--vwf-hs))" : c.hh * 100 + "%",
    aspectRatio: c.w + " / " + c.h,
  })

  return (
    <section
      ref={rootRef}
      className={"vwf-root" + (className ? " " + className : "")}
      data-in={inView ? "" : undefined}
      aria-label={brand + " enquiry and contact"}
      style={
        {
          height,
          width: "100%",
          "--vwf-ink": INK,
          "--vwf-text": CARD_TEXT,
          "--vwf-muted": CARD_MUTED,
          "--vwf-err": ERR,
        } as React.CSSProperties
      }
    >
      <style>{CSS}</style>

      <div ref={sceneRef} className="vwf-scene" aria-hidden="true" style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <div className="vwf-build">
          <div className="vwf-canvas">
            <div className="vwf-par vwf-sky">
              <img className="vwf-skyimg" src={url(A.sky)} alt="" width={1536} height={1024} decoding="async" />
            </div>
            <div className="vwf-par vwf-land">
              <img className="vwf-landimg" src={url(A.land)} alt="" width={1536} height={1024} decoding="async" />
              <span className="vwf-mist" />
              <span className="vwf-mist vwf-m2" />
            </div>
            <div className="vwf-par vwf-hikerpar">
              <div className="vwf-cut vwf-hiker" style={cut(A.hiker, true)}>
                <div className="vwf-hikerin">
                  <span className="vwf-shadow" />
                  <img src={url(A.hiker.src)} alt="" width={A.hiker.w} height={A.hiker.h} decoding="async" style={{ position: "relative" }} />
                </div>
              </div>
            </div>
            <div className="vwf-par vwf-grass">
              {A.tufts.map((t, i) => (
                <div key={i} className="vwf-cut vwf-tuft" style={cut(t)}>
                  <img src={url(t.src)} alt="" width={t.w} height={t.h} decoding="async" style={{ animationDelay: -t.d + "s" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="vwf-stack">
        <div className="vwf-card vwf-c1">
          <div className="vwf-top">
            <div className="vwf-mark">{mark ?? <DefaultMark label={brand} />}</div>
            <h2 className="vwf-h">
              <span className="vwf-hswap">
                <span data-off={done ? "" : undefined} aria-hidden={done || undefined}>
                  {h1}
                </span>
                <span className="vwf-hdone" data-off={done ? undefined : ""} aria-hidden={!done || undefined}>
                  {doneH}
                </span>
              </span>
            </h2>
          </div>
          <div className="vwf-swap" aria-live="polite">
            <p className="vwf-sub" data-off={done || error ? "" : undefined}>
              {sub}
            </p>
            <p className="vwf-donep" data-off={done ? undefined : ""}>
              {doneS}
            </p>
            <p id={id + "-err"} className="vwf-errp" role={error ? "alert" : undefined} data-off={error ? undefined : ""}>
              {lastErr.current}
            </p>
          </div>
          <form className="vwf-form" noValidate onSubmit={submit} onKeyDown={onKey}>
            <div className="vwf-join" data-phase={phase} data-err={error ? "" : undefined}>
              <label className="vwf-sr" htmlFor={id}>
                Email address
              </label>
              <input
                ref={inputRef}
                id={id}
                className="vwf-input"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={placeholder}
                value={value}
                tabIndex={open ? 0 : -1}
                aria-hidden={open ? undefined : true}
                readOnly={phase === "sending"}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? id + "-err" : undefined}
                onChange={(e) => {
                  setValue(e.target.value)
                  if (error && isEmail(e.target.value)) setError("")
                }}
              />
              <button
                ref={inkRef}
                className="vwf-ink"
                type="submit"
                aria-disabled={phase === "sending" || done ? true : undefined}
                aria-label={done ? doneLabel : open ? submitLabel : cta}
                onClick={(e) => {
                  if (phase === "sending" || done) e.preventDefault()
                }}
              >
                <span className="vwf-lab" data-off={phase === "idle" ? undefined : ""}>
                  {cta}
                </span>
                <span className="vwf-lab" data-off={phase === "open" ? undefined : ""}>
                  {submitLabel}
                  <Arrow />
                </span>
                <span className="vwf-lab" data-off={phase === "sending" ? undefined : ""}>
                  <span className="vwf-spin" />
                </span>
                <span className="vwf-lab" data-off={done ? undefined : ""}>
                  <svg className="vwf-tick" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {doneLabel}
                </span>
              </button>
            </div>
          </form>
        </div>

        <div className="vwf-card vwf-c2">
          <div className="vwf-ct">
            <b>{contactTitle}</b>
            <span>{contact}</span>
          </div>
          <div className="vwf-links">
            {lk.map((l) => (
              <a key={l.label} className="vwf-link" href={l.href} {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noreferrer" } : {})}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
