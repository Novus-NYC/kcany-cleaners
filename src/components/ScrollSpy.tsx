"use client"

import { useEffect } from "react"

/** Marks the link (aria-current="location") whose section is being read, inside the nav labelled `label`. */
export default function ScrollSpy({ label }: { label: string }) {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(`nav[aria-label="${label}"] a[href^="#"]`))
    const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter((el): el is HTMLElement => !!el)
    if (!targets.length) return
    const mark = (id: string) => links.forEach((a) => (a.hash === `#${id}` ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")))
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) mark(hit.target.id)
      },
      { rootMargin: "-30% 0px -60% 0px" },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [label])
  return null
}
