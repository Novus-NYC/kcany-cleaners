import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { NextSteps, PageIntro } from "@/components/ui"
import { excerpt, formatDate, news } from "@/data/content"

export const metadata: Metadata = {
  title: "협회소식",
  description: "세미나, 이사회, 시정부 간담회, 신년 모임. 뉴욕한인세탁협회가 회원들과 함께한 활동 소식입니다.",
}

export default function NewsPage() {
  const byYear = news.reduce<Record<string, typeof news>>((acc, p) => {
    const y = (p.eventDate ?? p.published).slice(0, 4)
    ;(acc[y] ||= []).push(p)
    return acc
  }, {})
  const years = Object.keys(byYear).sort((a, b) => b.localeCompare(a))

  return (
    <>
      <PageIntro
        kicker="News · 협회소식"
        crumb="협회소식"
        title="세탁협회가 하는 일"
        lede="협회는 회원들의 비지니스에 대한 이해와 권익 보호, 그리고 세탁 비지니스를 대외적으로 알리는 일을 하고 있습니다. 현장의 기록을 모았습니다."
      />
      <section className="bg-paper" data-theme="light">
        <div className="shell py-16 sm:py-24">
          <nav aria-label="연도별 이동" className="flex flex-wrap gap-2">
            {years.map((y) => (
              <a key={y} href={`#y${y}`} className="border border-line px-3 py-1.5 font-mono text-[0.85rem] hover:border-ink">
                {y}
              </a>
            ))}
          </nav>
          {years.map((y) => (
            <section key={y} id={`y${y}`} className="mt-14">
              <h2 className="border-b border-ink pb-3 font-serif text-[2.4rem] font-black">{y}</h2>
              <ul>
                {byYear[y].map((p) => (
                  <li key={p.slug} className="border-b border-line" data-reveal>
                    <Link href={`/news/${p.slug}`} className="group grid gap-5 py-7 sm:grid-cols-[9rem_1fr_12rem] sm:items-start">
                      <span className="font-mono text-[0.9rem] text-coral-deep">{p.eventDate ? formatDate(p.eventDate) : formatDate(p.published)}</span>
                      <span>
                        <span className="block font-serif text-[1.45rem] font-bold leading-snug">
                          <span className="link-u">{p.title}</span>
                        </span>
                        <span className="mt-2 block text-muted">{excerpt(p, 120)}</span>
                      </span>
                      {p.images[0] && (
                        <span className="relative block aspect-[4/3] overflow-hidden bg-paper-2 max-sm:max-w-[16rem]">
                          <Image src={p.images[0].src} alt="" fill sizes="(max-width: 640px) 256px, 192px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <NextSteps title="다음 소식의 주인공이 되어 주세요." links={[{ href: "/events", label: "행사 일정", primary: true }, { href: "/gallery", label: "갤러리" }]} />
    </>
  )
}
