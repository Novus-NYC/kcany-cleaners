"use client"

import { useEffect, useRef } from "react"

/**
 * Counts a real number up when it scrolls into view. The server renders the
 * final value, so no-JS, crawlers and reduced motion all see the true figure.
 */
export default function CountUp({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const fmt = (n: number) => Math.round(n).toLocaleString("en-US") + suffix
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight && r.bottom > 0) return // already on screen: leave the true value
    el.textContent = fmt(0)
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / 1400)
          el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, suffix])

  return (
    <span ref={ref} className={className}>
      {to.toLocaleString("en-US")}
      {suffix}
    </span>
  )
}
