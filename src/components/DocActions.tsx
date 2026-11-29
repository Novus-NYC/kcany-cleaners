"use client"

import { useState } from "react"

/**
 * Print this item, or copy a direct link to paste into KakaoTalk.
 * `target` is the id of the element to print on its own (optional).
 */
export default function DocActions({ target, anchor, className = "" }: { target?: string; anchor?: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  const print = () => {
    const el = target ? document.getElementById(target) : null
    if (el) {
      el.querySelector("details")?.setAttribute("open", "")
      el.classList.add("print-target")
      document.body.classList.add("print-one")
    }
    const done = () => {
      el?.classList.remove("print-target")
      document.body.classList.remove("print-one")
      window.removeEventListener("afterprint", done)
    }
    window.addEventListener("afterprint", done)
    window.print()
  }

  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}${anchor ? `#${anchor}` : ""}`
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const t = document.createElement("textarea")
      t.value = url
      document.body.appendChild(t)
      t.select()
      document.execCommand("copy")
      t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const btn = "inline-flex min-h-[2.75rem] items-center gap-2 border border-ink/30 px-4 text-[0.95rem] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper"
  return (
    <div className={`no-print flex flex-wrap gap-2 ${className}`}>
      <button type="button" onClick={print} className={btn}>
        <span aria-hidden="true">⎙</span> 인쇄하기
      </button>
      <button type="button" onClick={copy} className={btn}>
        <span aria-hidden="true">⧉</span> {copied ? "복사했습니다. 카카오톡에 붙여 넣으세요" : "링크 복사"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "링크를 복사했습니다" : ""}
      </span>
    </div>
  )
}
