"use client"

import { useEffect, useState } from "react"

type Topic = { key: string; label: string; count: number }

/**
 * Progressive enhancement for the server-rendered resource list: topic chips,
 * text search, and opening the item a link points to (#doc-edu-41).
 */
export default function ResourceFilter({ topics }: { topics: Topic[] }) {
  const [q, setQ] = useState("")
  const [topic, setTopic] = useState<string | null>(null)
  const [shown, setShown] = useState<number | null>(null)

  useEffect(() => {
    const term = q.trim().toLowerCase()
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-resource]"))
    let n = 0
    for (const el of items) {
      const hitText = !term || (el.dataset.resource ?? "").includes(term)
      const hitTopic = !topic || (el.dataset.topics ?? "").split(" ").includes(topic)
      el.hidden = !(hitText && hitTopic)
      if (!el.hidden) n++
    }
    document.querySelectorAll<HTMLElement>("[data-resource-group]").forEach((g) => {
      g.hidden = !!(term || topic) && !g.querySelector("[data-resource]:not([hidden])")
    })
    setShown(term || topic ? n : null)
  }, [q, topic])

  // open and show the item a link points to
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!id.startsWith("doc-")) return
      const el = document.getElementById(id)
      if (!el) return
      setQ("")
      setTopic(null)
      el.hidden = false
      el.querySelector("details")?.setAttribute("open", "")
      requestAnimationFrame(() => {
        el.scrollIntoView({ block: "start" })
        el.querySelector<HTMLElement>("summary")?.focus({ preventScroll: true })
      })
    }
    open()
    window.addEventListener("hashchange", open)
    return () => window.removeEventListener("hashchange", open)
  }, [])

  const chip = (active: boolean) =>
    `inline-flex min-h-[2.75rem] items-center gap-2 border px-4 text-[0.97rem] font-semibold transition-colors ${
      active ? "border-ink bg-ink text-paper" : "border-ink/25 bg-white hover:border-ink"
    }`

  return (
    <div className="no-print">
      <p id="topic-label" className="font-semibold">
        주제별로 보기
      </p>
      <div role="group" aria-labelledby="topic-label" className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={chip(topic === null)} aria-pressed={topic === null} onClick={() => setTopic(null)}>
          전체
        </button>
        {topics.map((t) => (
          <button key={t.key} type="button" className={chip(topic === t.key)} aria-pressed={topic === t.key} onClick={() => setTopic(topic === t.key ? null : t.key)}>
            {t.label} <span className="font-mono text-[0.8rem] opacity-70">{t.count}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor="resource-q" className="font-semibold">
          단어로 찾기
        </label>
        <input
          id="resource-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="예: 보일러, 최저임금, CATS"
          className="min-h-[3rem] w-full max-w-[26rem] border border-ink/40 bg-white px-4 text-[1rem] placeholder:text-muted focus:border-ink"
        />
        <p className="text-[0.95rem] text-muted" aria-live="polite">
          {shown !== null && (shown ? `${shown}건의 자료` : "찾는 자료가 없습니다. 다른 단어로 찾아보시거나 협회에 문의해 주세요.")}
        </p>
      </div>
    </div>
  )
}
