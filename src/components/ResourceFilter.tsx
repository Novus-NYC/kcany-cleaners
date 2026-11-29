"use client"

import { useEffect, useState } from "react"

/** Progressive enhancement: filters the server-rendered resource list. */
export default function ResourceFilter() {
  const [q, setQ] = useState("")
  const [shown, setShown] = useState<number | null>(null)

  useEffect(() => {
    const term = q.trim().toLowerCase()
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-resource]"))
    let n = 0
    for (const el of items) {
      const hit = !term || (el.dataset.resource ?? "").includes(term)
      el.hidden = !hit
      if (hit) n++
    }
    document.querySelectorAll<HTMLElement>("[data-resource-group]").forEach((g) => {
      g.hidden = !!term && !g.querySelector("[data-resource]:not([hidden])")
    })
    setShown(term ? n : null)
  }, [q])

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <label htmlFor="resource-q" className="font-semibold">
        자료 검색
      </label>
      <input
        id="resource-q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="예: 보일러, 최저임금, CATS"
        className="min-h-[3rem] w-full max-w-[26rem] border border-ink/40 bg-white px-4 text-[1rem] placeholder:text-muted focus:border-ink"
      />
      <p className="text-[0.9rem] text-muted" aria-live="polite">
        {shown !== null && (shown ? `${shown}건의 자료` : "검색 결과가 없습니다. 다른 단어로 찾아보세요.")}
      </p>
    </div>
  )
}
