"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { contact, nav, org, primaryCta } from "@/data/site"

type Theme = "dark" | "light"

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>("light")
  const [scrolled, setScrolled] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // read the theme of whatever section sits under the bar
  const sample = useCallback(() => {
    const y = (document.querySelector("header")?.getBoundingClientRect().height ?? 68) + 2
    const el = document.elementFromPoint(window.innerWidth / 2, y)
    const host = el?.closest<HTMLElement>("[data-theme]")
    setTheme(host?.dataset.theme === "dark" ? "dark" : "light")
    setScrolled(window.scrollY > 8)
  }, [])

  useEffect(() => {
    let queued = false
    const onScroll = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        queued = false
        sample()
      })
    }
    sample()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [sample, pathname])

  useEffect(() => setOpen(false), [pathname])

  // the page plate (template.tsx) only plays on in-site navigation, never on the first load
  const firstPath = useRef(true)
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false
      return
    }
    document.documentElement.classList.add("navigated")
  }, [pathname])

  // mobile panel: lock scroll, trap focus, close on Escape
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const panel = panelRef.current
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a, button") ?? [])
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === "Tab") {
        const f = focusables()
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const dark = theme === "dark"
  const surface = !scrolled && dark ? "bg-transparent border-transparent" : dark ? "bg-ink border-line-dark" : "bg-paper border-line"
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/")

  // language switch: English is one page (/en); "KO" returns to the Korean page the visitor came from
  const onEn = pathname === "/en"
  const [koPath, setKoPath] = useState("/")
  useEffect(() => {
    if (pathname !== "/en") setKoPath(pathname)
  }, [pathname])
  const langSwitch = (className = "") => (
    <div role="group" aria-label="언어 선택 (Language)" className={`lang-switch ${className}`}>
      <Link href={koPath} lang="ko" hrefLang="ko" aria-current={onEn ? undefined : "true"} title="한국어">
        KO
      </Link>
      <span aria-hidden="true" className="opacity-50">/</span>
      <Link href="/en" lang="en" hrefLang="en" aria-current={onEn ? "true" : undefined} title="English">
        EN
      </Link>
    </div>
  )

  return (
    <header data-theme={dark ? "dark" : "light"} className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${surface} ${dark ? "text-steam" : "text-ink"}`}>
      <div className="shell flex h-nav items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src={dark ? "/brand/emblem-white.png" : "/brand/emblem-black.png"}
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 transition-transform duration-300 group-hover:scale-90 group-active:scale-[0.85] sm:h-10 sm:w-10"
            priority
          />
          <span className="leading-tight">
            <span className="sr-only">홈: </span>
            <span className="block font-serif text-[1.05rem] font-bold tracking-[-0.01em] sm:text-[1.15rem]">
              <span className="link-u">{org.nameKo}</span>
            </span>
            <span className={`block whitespace-nowrap font-mono text-[0.8125rem] tracking-[0.04em] ${dark ? "text-muted-dark" : "text-muted"}`}>KCANY · SINCE 1978</span>
          </span>
        </Link>

        <nav aria-label="주요 메뉴" className="desk-nav hidden xl:block">
          <ul className="flex items-center gap-5 text-[0.95rem] font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="nav-link link-u py-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {langSwitch("hidden lg:flex")}
          <Link href={primaryCta.href} className="btn btn-primary hidden !min-h-[2.6rem] whitespace-nowrap !px-4 text-[0.95rem] sm:inline-flex">
            {primaryCta.label}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle relative flex h-11 w-11 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="메뉴 열기"
            onClick={() => setOpen(true)}
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-[6px]">
              <span className="h-[2px] w-full bg-current" />
              <span className="h-[2px] w-4 bg-current" />
              <span className="h-[2px] w-full bg-current" />
            </span>
          </button>
          <noscript>
            <a href="#footer-pages" className="flex h-11 items-center px-2 font-semibold xl:hidden">
              메뉴
            </a>
          </noscript>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="전체 메뉴"
          data-theme="dark"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-steam"
        >
          <div className="shell flex h-nav shrink-0 items-center justify-between">
            <span className="font-serif text-[1.15rem] font-bold">{org.nameKo}</span>
            <button
              type="button"
              className="flex h-11 items-center gap-2 px-2 font-mono text-[0.85rem] tracking-[0.1em]"
              onClick={() => {
                setOpen(false)
                toggleRef.current?.focus()
              }}
            >
              닫기
              <span aria-hidden="true" className="relative block h-5 w-5">
                <span className="absolute left-0 top-1/2 h-[2px] w-5 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-[2px] w-5 -rotate-45 bg-current" />
              </span>
            </button>
          </div>
          <nav aria-label="모바일 메뉴" className="shell flex-1 pb-10 pt-4">
            <div className="mb-4 flex items-center justify-between gap-4 border border-line-dark px-4 py-2">
              <span className="font-semibold">
                언어 <span lang="en" className="font-normal text-muted-dark">Language</span>
              </span>
              {langSwitch()}
            </div>
            <ul className="divide-y divide-line-dark border-y border-line-dark">
              {[{ href: "/", label: "홈", en: "Home" }, ...nav].map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex items-baseline justify-between py-3.5"
                    style={{ animation: `menuIn .45s ${i * 30}ms both cubic-bezier(.2,.7,.2,1)` }}
                  >
                    <span className="font-serif text-[1.6rem] font-bold">{item.label}</span>
                    <span className="font-mono text-[0.8125rem] tracking-[0.14em] text-muted-dark">{item.en.toUpperCase()}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={primaryCta.href} className="btn btn-primary mt-8 w-full">
              {primaryCta.label} <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href={contact.phoneHref} className="btn btn-ghost mt-3 w-full">
              전화 {contact.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
