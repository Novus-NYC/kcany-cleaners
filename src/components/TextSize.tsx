"use client"

import { useEffect, useState } from "react"

/** Three text sizes for readers who want larger type. Remembered on this device. */
const SIZES = [
  { key: "base", label: "가", name: "보통", scale: "100%" },
  { key: "lg", label: "가", name: "크게", scale: "112.5%" },
  { key: "xl", label: "가", name: "아주 크게", scale: "125%" },
] as const

export default function TextSize({ className = "" }: { className?: string }) {
  const [size, setSize] = useState<string>("base")

  useEffect(() => {
    try {
      setSize(localStorage.getItem("kcany-text") ?? "base")
    } catch {}
  }, [])

  const apply = (key: string) => {
    const s = SIZES.find((x) => x.key === key) ?? SIZES[0]
    document.documentElement.style.fontSize = s.scale
    document.documentElement.dataset.text = key
    setSize(key)
    try {
      localStorage.setItem("kcany-text", key)
    } catch {}
    window.dispatchEvent(new Event("resize"))
  }

  return (
    <div role="group" aria-label="글자 크기" className={`flex items-center gap-0.5 ${className}`}>
      <span aria-hidden="true" className="mr-1 text-[0.8rem] font-medium opacity-75">
        글자
      </span>
      {SIZES.map((s, i) => (
        <button key={s.key} type="button" className="size-btn" aria-pressed={size === s.key} aria-label={`글자 크기 ${s.name}`} title={`글자 ${s.name}`} onClick={() => apply(s.key)}>
          <span aria-hidden="true" style={{ fontSize: `${0.85 + i * 0.2}rem` }}>
            {s.label}
          </span>
        </button>
      ))}
    </div>
  )
}
