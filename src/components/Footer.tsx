import Image from "next/image"
import Link from "next/link"
import { contact, nav, org, primaryCta } from "@/data/site"

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink text-steam" data-theme="dark">
      <div className="shell pb-10 pt-20 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker text-muted-dark">Since 1978 · New York</p>
            <p className="mt-5 max-w-[18ch] font-serif text-[2rem] font-bold leading-[1.25] sm:text-[2.6rem]">{org.slogan}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={primaryCta.href} className="btn btn-primary">
                {primaryCta.label} <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <a href={contact.phoneHref} className="btn btn-ghost">
                {contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5">
            <div>
              <h2 className="kicker !font-mono text-muted-dark">Contact</h2>
              <address className="mt-4 space-y-2 not-italic">
                <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className="link-u block">
                  {contact.addressLine}
                </a>
                <a href={contact.phoneHref} className="link-u block">
                  T. {contact.phoneDisplay}
                </a>
                <a href={contact.emailHref} className="link-u block break-all">
                  {contact.email}
                </a>
                <span className="block text-muted-dark">카카오톡 ID {contact.kakaoId}</span>
              </address>
            </div>
            <nav aria-label="하단 메뉴" id="footer-pages">
              <h2 className="kicker !font-mono text-muted-dark">Pages</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-1">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-u">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/membership" className="link-u">
                    회원 가입
                  </Link>
                </li>
                <li>
                  <Link href="/en" lang="en" className="link-u">
                    English
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <p aria-hidden="true" className="footer-mark mt-20 select-none font-serif font-black text-steam" data-reveal="mask">
          {org.nameKo}
        </p>

        <div className="perf mt-10 text-steam" aria-hidden="true" />

        <div className="mt-8 flex flex-col gap-6 text-[0.9rem] text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Image src="/brand/emblem-white.png" alt="" width={36} height={36} className="h-9 w-9 opacity-80" />
            <span>
              © {year} {org.nameEn}. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#main" className="link-u text-steam">
              맨 위로 ↑
            </a>
            <a href="https://novusnyc.org" target="_blank" rel="noopener noreferrer" className="link-u text-steam">
              Made by Novus
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
