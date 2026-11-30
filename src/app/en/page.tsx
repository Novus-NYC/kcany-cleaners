import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Photo } from "@/components/ui"
import { img } from "@/data/content"
import { board, contact, english, org } from "@/data/site"

export const metadata: Metadata = {
  title: "About KCANY (English)",
  description: "The Korean Cleaners Association of New York (KCANY), founded 1978, represents about 1,000 Korean-owned dry cleaners across New York City.",
  alternates: { canonical: "/en", languages: { ko: "/about", en: "/en" } },
}

export default function EnglishPage() {
  const leads = board.filter((b) => b.lead)
  const roleEn: Record<string, string> = { "제30·31대 회장": "President (30th and 31st terms)", 수석부회장: "First Vice President", 이사장: "Chairman of the Board" }
  return (
    <div lang="en">
      <section className="bg-ink pt-nav text-steam" data-theme="dark">
        <div className="shell grid gap-10 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[0.8rem] tracking-[0.1em] text-muted-dark">
              <Link href="/" className="link-u">
                HOME
              </Link>{" "}
              / ENGLISH
            </nav>
            <span className="tag">English · Since 1978</span>
            <h1 className="mt-6 text-[2.3rem] font-black leading-[1.12] sm:text-[3.3rem] lg:text-[3.8rem]" data-reveal>
              {english.title}
            </h1>
            <p className="mt-6 max-w-[38rem] text-[1.15rem] leading-[1.7] text-steam/85">{english.lede}</p>
            <p className="mt-4 text-[0.95rem] text-muted-dark">
              {org.nameKo} ·{" "}
              <Link href="/" lang="ko" className="link-u text-steam">
                한국어 홈페이지
              </Link>
            </p>
          </div>
          <div className="lg:col-span-5">
            <Photo media="story/sbs-2024" sizes="(max-width: 1024px) 100vw, 480px" ratio="4 / 3" alt="Korean small business owners at a 2024 meeting with New York City agencies" caption="Meeting with city agencies, 2024" priority />
          </div>
        </div>
      </section>

      <section className="bg-paper" data-theme="light">
        <div className="shell py-16 sm:py-20">
          <dl className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {english.facts.map((f) => (
              <div key={f.k} className="bg-paper p-6">
                <dt className="font-mono text-[0.8125rem] uppercase tracking-[0.1em] text-muted">{f.k}</dt>
                <dd className="mt-2 font-serif text-[1.5rem] font-bold leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-20 text-[2rem] font-bold sm:text-[2.6rem]" data-reveal>
            What we do
          </h2>
          <ul className="mt-8 grid gap-10 md:grid-cols-2">
            {english.work.map((w) => (
              <li key={w.t} className="border-t-2 border-ink pt-5" data-reveal>
                <h3 className="font-sans text-[1.25rem] font-semibold">{w.t}</h3>
                <p className="mt-2 text-muted">{w.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-2" data-theme="light">
        <div className="shell grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[2rem] font-bold sm:text-[2.4rem]">Recent advocacy</h2>
            <ol className="mt-8 border-t border-ink">
              {english.record.map((r) => (
                <li key={r.d + r.t} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4">
                  <span className="font-mono text-[0.85rem] text-blue">{r.d}</span>
                  <span>{r.t}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="text-[2rem] font-bold sm:text-[2.4rem]">Leadership</h2>
            <ul className="mt-8 grid grid-cols-3 gap-4">
              {leads.map((m) => (
                <li key={m.name}>
                  <div className="relative aspect-square overflow-hidden bg-ink-2">
                    {m.photo && <Image src={img(m.photo).src} alt={`${m.name}, ${roleEn[m.role] ?? m.role}`} fill sizes="200px" className="object-cover" />}
                  </div>
                  <p className="mt-3 font-semibold" lang="ko">
                    {m.name}
                  </p>
                  <p className="text-[0.9rem] text-muted">{roleEn[m.role] ?? m.role}</p>
                  <p className="text-[0.9rem] text-muted">{m.business}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 border-t-2 border-ink pt-6">
              <h2 className="text-[1.6rem] font-bold">Contact</h2>
              <p className="mt-2 text-muted">{english.contactNote}</p>
              <ul className="mt-4 space-y-1.5">
                <li>
                  <a href={contact.emailHref} className="link-u font-semibold">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a href={contact.phoneHref} className="link-u">
                    +1 {contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className="link-u">
                    {contact.addressLine}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
