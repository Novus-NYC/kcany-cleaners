"use client"

import Image from "next/image"
import { useEffect, useRef, type ReactNode } from "react"
import { PressScene, type Slide } from "./pressScene"

export type StorySlide = Slide & { alt: string; year: string; caption: string }

/** Wipe length: calm, but quick enough to keep up with reading. */
const PRESS_SECONDS = 0.95
/** Scroll faster than this (chapters per second) and the frame waits for you to settle. */
const FLICK_SPEED = 2.2

type Stats = { frames: number; avg: number; p95: number; worst: number; dpr: number }
declare global {
  interface Window {
    __kcanyScene?: { stats: () => Stats; reset: () => void; state: () => { from: number; to: number; m: number; target: number; speed: number } }
  }
}

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

/** Serve textures through the Next image optimizer at a size that suits the frame. */
const texUrl = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=72`

export default function StoryScene({ children, label, chapters, slides }: { children: ReactNode; label: string; chapters: string[]; slides: StorySlide[] }) {
  const rootRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const capRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const frame = frameRef.current
    const canvas = canvasRef.current
    if (!root || !frame || !canvas) return
    const N = slides.length

    let disposed = false
    let raf = 0
    let scene: PressScene | null = null
    let visible = true
    let pageVisible = document.visibilityState === "visible"
    // dev-only QA flags (?reduced-motion, ?no-webgl); removed from production builds
    const qa = process.env.NODE_ENV !== "production" ? new URLSearchParams(window.location.search) : null
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || !!qa?.has("reduced-motion")
    let dprCap = 1.75

    let raw = 0
    let time = 0
    let last = performance.now()
    // wipe state: resting on `shapeA`, or pressing shapeA → shapeB
    let shapeA = 0
    let shapeB = 0
    let m = 0
    let pressStart = 0
    let pressing = false
    let target = 0
    let targetSince = 0
    let lastRaw = 0
    let speed = 0
    let capKey = -1
    const zoom = slides.map(() => 1.04)

    const dts: number[] = []
    let frames = 0
    window.__kcanyScene = {
      stats: () => {
        const s = [...dts].sort((a, b) => a - b)
        const avg = s.reduce((a, b) => a + b, 0) / (s.length || 1)
        return { frames, avg, p95: s[Math.floor(s.length * 0.95)] ?? 0, worst: s[s.length - 1] ?? 0, dpr: Math.min(window.devicePixelRatio || 1, dprCap) }
      },
      reset: () => {
        dts.length = 0
        frames = 0
      },
      state: () => ({ from: shapeA, to: pressing ? shapeB : shapeA, m, target, speed }),
    }

    // chapter k is "centred" when its anchor crosses the viewport middle
    const chapterEls = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"))
    const readScroll = () => {
      const c = window.innerHeight / 2
      const centers = chapterEls.map((el) => {
        const r = el.getBoundingClientRect()
        return r.top + Math.min(r.height, window.innerHeight) / 2
      })
      centers[0] = Math.min(centers[0], c)
      let v = 0
      if (c >= centers[centers.length - 1]) v = centers.length - 1
      else
        for (let k = 0; k < centers.length - 1; k++) {
          if (c >= centers[k] && c < centers[k + 1]) {
            v = k + (c - centers[k]) / Math.max(1, centers[k + 1] - centers[k])
            break
          }
        }
      raw = Math.min(N - 1, Math.max(0, v))
    }

    // chapter rail (desktop) and progress bar (phone)
    let railKey = -1
    const updateRail = () => {
      const rail = railRef.current
      const bar = barRef.current
      const r = root.getBoundingClientRect()
      const inStory = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5
      const p = String(raw / (N - 1))
      for (const el of [rail, bar]) {
        if (!el) continue
        el.dataset.hidden = inStory ? "false" : "true"
        el.style.setProperty("--p", p)
      }
      const k = Math.round(raw)
      if (k === railKey) return
      railKey = k
      rail?.querySelectorAll("a").forEach((a, i) => (i === k ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")))
      const name = bar?.querySelector(".name")
      if (name) name.textContent = `${k + 1}/${N} · ${chapters[k] ?? ""}`
    }

    // the claim-tag caption on the print follows the photo that is showing
    const setCaption = (k: number) => {
      const cap = capRef.current
      if (!cap || k === capKey) return
      capKey = k
      cap.classList.remove("is-in")
      const s = slides[k]
      const year = cap.querySelector(".cap-year")
      const text = cap.querySelector(".cap-text")
      requestAnimationFrame(() => {
        if (year) year.textContent = s.year
        if (text) text.textContent = s.caption
        cap.classList.add("is-in")
      })
    }

    let railQueued = false
    const onScroll = () => {
      if (railQueued) return
      railQueued = true
      requestAnimationFrame(() => {
        railQueued = false
        readScroll()
        updateRail()
      })
    }

    const sizeCanvas = () => {
      const r = frame.getBoundingClientRect()
      scene?.resize(r.width, r.height, dprCap)
    }

    // textures: the current chapter first, then the rest in order of distance
    const loading = new Set<number>()
    const texWidth = () => {
      const r = frame.getBoundingClientRect()
      const need = r.width * Math.min(window.devicePixelRatio || 1, dprCap)
      return need > 1500 ? 1920 : need > 1000 ? 1200 : 1080
    }
    const load = async (i: number) => {
      if (!scene || scene.has(i) || loading.has(i)) return
      loading.add(i)
      try {
        const res = await fetch(texUrl(slides[i].src, texWidth()))
        if (!res.ok) throw new Error("tex")
        const bmp = await createImageBitmap(await res.blob())
        if (disposed || !scene) return
        scene.upload(i, bmp, bmp.width, bmp.height)
        bmp.close?.()
      } catch {
        // fall back to the original file
        try {
          const img = new window.Image()
          img.decoding = "async"
          img.src = slides[i].src
          await img.decode()
          if (!disposed && scene) scene.upload(i, img, img.naturalWidth, img.naturalHeight)
        } catch {}
      } finally {
        loading.delete(i)
      }
    }
    // only the print on screen and its neighbours; the rest load as the reader gets close
    const loadNear = async (k: number) => {
      for (const i of [k, k + 1, k - 1]) {
        if (disposed) return
        if (i >= 0 && i < N) await load(i)
      }
    }

    const loop = (now: number) => {
      raf = 0
      if (disposed || !scene) return
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      if (frames > 2) {
        dts.push(dt * 1000)
        if (dts.length > 600) dts.shift()
      }
      frames++
      if (frames === 120 && dprCap > 1) {
        const avg = dts.reduce((a, b) => a + b, 0) / dts.length
        if (avg > 24) {
          dprCap = 1
          sizeCanvas()
        }
      }
      time += dt
      readScroll()
      speed += (Math.abs(raw - lastRaw) / Math.max(dt, 0.001) - speed) * (1 - Math.exp(-dt * 10))
      lastRaw = raw
      // chapter, with hysteresis so small back-and-forth scrolls don't flip it
      if (Math.abs(raw - target) > 0.55) {
        const next = Math.round(raw)
        if (next !== target) {
          target = next
          targetSince = time
          void loadNear(target)
        }
      }
      if (pressing) {
        const lin = Math.min(1, (time - pressStart) / PRESS_SECONDS)
        m = ease(lin)
        if (lin > 0.5) setCaption(shapeB)
        if (lin >= 1) {
          shapeA = shapeB
          m = 0
          pressing = false
        }
      }
      // one press straight to wherever the reader is; during a fast flick, wait for the scroll to settle
      if (!pressing && target !== shapeA && scene.has(target) && (speed < FLICK_SPEED || time - targetSince > 0.35)) {
        shapeB = target
        pressStart = time
        pressing = true
        m = 0
      }
      // each print drifts slowly closer as its chapter is read (scroll-linked)
      for (let i = 0; i < N; i++) {
        const local = Math.min(1, Math.max(0, (raw - i + 0.6) / 1.4))
        // plus a slow breath (about 0.5%) so the print never freezes while someone reads
        const z = 1.03 + 0.06 * local + 0.005 * Math.sin(time * 0.4 + i)
        zoom[i] += (z - zoom[i]) * (1 - Math.exp(-dt * 4))
      }
      const b = pressing ? shapeB : shapeA
      const drawn = scene.render({ a: shapeA, b, m, zoomA: zoom[shapeA], zoomB: zoom[b], time, motion: 1 })
      if (drawn && !root.classList.contains("scene-live")) root.classList.add("scene-live")
      schedule()
    }
    const schedule = () => {
      if (!raf && visible && pageVisible && !disposed && scene) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }

    const onVis = () => {
      pageVisible = document.visibilityState === "visible"
      schedule()
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        schedule()
      },
      { rootMargin: "100px 0px" },
    )

    // no WebGL, or reduced motion: each chapter shows its own still photograph
    const fail = () => root.classList.add("no-scene")

    const init = () => {
      if (disposed) return
      if (reduce) return fail()
      // phones get inline prints with a CSS press instead of the WebGL scene (see globals.css)
      if (window.matchMedia("(max-width: 1023px)").matches) return fail()
      const gl = qa?.has("no-webgl") ? null : PressScene.create(canvas)
      if (gl) {
        try {
          scene = new PressScene(canvas, slides, gl)
        } catch {
          scene = null
        }
      }
      if (!scene) return fail()
      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault()
        scene = null
        cancelAnimationFrame(raf)
        raf = 0
        root.classList.remove("scene-live")
        fail()
      })
      sizeCanvas()
      readScroll()
      target = shapeA = shapeB = Math.round(raw)
      lastRaw = raw
      setCaption(shapeA)
      void loadNear(shapeA)
      schedule()
    }

    io.observe(root)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    const onResize = () => sizeCanvas()
    window.addEventListener("resize", onResize)
    document.addEventListener("visibilitychange", onVis)
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    if (idle) idle(init, { timeout: 500 })
    else setTimeout(init, 60)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVis)
      scene?.dispose()
      delete window.__kcanyScene
    }
  }, [chapters, slides])

  const jump = (e: React.MouseEvent<HTMLAnchorElement>, k: number) => {
    const el = document.getElementById(`chapter-${k}`)
    if (!el) return
    e.preventDefault()
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: reduce ? "auto" : "smooth" })
    el.focus({ preventScroll: true })
  }

  const first = slides[0]

  return (
    <section ref={rootRef} className="story" aria-label={label} data-theme="dark">
      <div className="story-stage" aria-hidden="true">
        <div ref={frameRef} className="story-frame">
          {/* the first print is real HTML for a fast first paint; the canvas takes over once ready */}
          <Image src={first.src} alt="" fill priority sizes="(max-width: 1023px) 100vw, 54vw" quality={72} className="story-poster object-cover" />
          <canvas ref={canvasRef} />
          <figure ref={capRef} className="story-cap is-in">
            <span className="cap-year">{first.year}</span>
            <span className="cap-text">{first.caption}</span>
          </figure>
        </div>
      </div>
      <div className="story-chapters">{children}</div>
      <nav ref={railRef} className="story-rail" aria-label="이야기 순서" data-hidden="true">
        <ol>
          {chapters.map((c, k) => (
            <li key={c}>
              <a href={`#chapter-${k}`} onClick={(e) => jump(e, k)} title={c}>
                <span className="label">{c}</span>
                <span className="dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div ref={barRef} className="story-bar" aria-hidden="true" data-hidden="true">
        <span className="name">
          1/{chapters.length} · {chapters[0]}
        </span>
        <span className="track">
          <span className="fill block" />
        </span>
      </div>
    </section>
  )
}
