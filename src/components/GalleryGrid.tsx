"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import type { Img } from "@/data/content"

export default function GalleryGrid({ title, images, archive }: { title: string; images: Img[]; archive?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  // first rows only; the rest load when asked for (the viewer still steps through every photo)
  const first = archive ? 6 : 4
  const [all, setAll] = useState(images.length <= first + 2)
  const shown = all ? images : images.slice(0, first)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  const show = (i: number, el: HTMLElement) => {
    lastFocus.current = el
    setOpen(i)
  }
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length])

  useEffect(() => {
    const dlg = dialogRef.current
    if (!dlg) return
    if (open !== null && !dlg.open) dlg.showModal()
    if (open === null && dlg.open) {
      dlg.close()
      lastFocus.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, step])

  const alt = (i: number) => (archive ? `협회 스크랩북 옛 사진 ${i + 1}` : `${title} 사진 ${i + 1}`)
  const cur = open !== null ? images[open] : null

  return (
    <>
      <ul className={`mt-4 grid gap-2 ${archive ? "grid-cols-3 sm:grid-cols-4 lg:grid-cols-6" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"}`}>
        {shown.map((im, i) => (
          <li key={im.src} data-reveal={i < first ? "fade" : undefined} style={{ ["--d" as string]: `${(i % 6) * 40}ms` }}>
            <button
              type="button"
              onClick={(e) => show(i, e.currentTarget)}
              className="group relative block w-full overflow-hidden bg-paper-2"
              style={{ aspectRatio: archive ? "3 / 4" : "4 / 3" }}
              aria-label={`${alt(i)} 크게 보기`}
            >
              <Image src={im.src} alt={alt(i)} width={300} height={archive ? 400 : 225} quality={60} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      {!all && (
        <button type="button" onClick={() => setAll(true)} className="btn btn-ghost mt-4 !min-h-[2.75rem] text-[0.95rem]">
          나머지 {images.length - first}장 더 보기
        </button>
      )}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => {
          if (e.target === dialogRef.current) close()
        }}
        className="m-auto max-h-[100dvh] max-w-[100vw] bg-transparent p-0 backdrop:bg-ink/90"
        aria-label={`${title} 사진 보기`}
      >
        {cur && (
          <div className="flex h-[100dvh] w-[100vw] flex-col items-center justify-center gap-4 p-4 text-steam">
            <div className="relative h-[78dvh] w-full max-w-[1200px]">
              <Image src={cur.src} alt={alt(open!)} fill sizes="100vw" quality={80} className="object-contain" />
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => step(-1)} className="btn btn-ghost !min-h-[2.75rem]" aria-label="이전 사진">
                ←
              </button>
              <span className="font-mono text-[0.85rem]">
                {open! + 1} / {images.length}
              </span>
              <button type="button" onClick={() => step(1)} className="btn btn-ghost !min-h-[2.75rem]" aria-label="다음 사진">
                →
              </button>
              <button type="button" onClick={close} className="btn btn-light !min-h-[2.75rem]">
                닫기
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
