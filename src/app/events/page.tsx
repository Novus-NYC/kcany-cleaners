import type { Metadata } from "next"
import Link from "next/link"
import { NextSteps, PageIntro } from "@/components/ui"
import { dateParts } from "@/data/content"
import { contact, events, nextGathering } from "@/data/site"

export const revalidate = 86400

export const metadata: Metadata = {
  title: "행사",
  description: "뉴욕한인세탁협회의 세미나, 세탁인 모임, 신년 파티, 시정부 간담회 일정과 지난 행사 기록입니다.",
}

export default function EventsPage() {
  // "today" is evaluated at build/request time so past events never show as upcoming
  const today = new Date().toISOString().slice(0, 10)
  const upcoming = events.filter((e) => e.date >= today).reverse()
  const past = events.filter((e) => e.date < today)

  return (
    <>
      <PageIntro
        kicker="Events · 행사"
        crumb="행사"
        title="모이면 정보가 되고, 힘이 됩니다."
        lede="세미나와 세탁인 모임, 신년 파티와 송년의 밤. 협회 행사는 모두 회원을 위한 자리입니다."
      />

      <section className="bg-paper" data-theme="light">
        <div className="shell py-16 sm:py-20">
          <h2 className="kicker text-muted">Upcoming</h2>
          {upcoming.length > 0 ? (
            <ul className="mt-6 grid gap-4">
              {upcoming.map((e) => (
                <EventRow key={e.date + e.title} e={e} highlight />
              ))}
            </ul>
          ) : (
            <div className="mt-6 grid gap-6 border-2 border-dashed border-ink/30 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
              <div>
                <p className="font-serif text-[1.5rem] font-bold">{nextGathering.label}</p>
                <p className="mt-2 text-muted">
                  {nextGathering.note} 행사 소식은 카카오톡(ID {contact.kakaoId})과 협회 대표전화로도 안내합니다.
                </p>
              </div>
              <a href={contact.phoneHref} className="btn btn-primary">
                {contact.phoneDisplay}
              </a>
            </div>
          )}

          <h2 className="kicker mt-20 text-muted">Past events · 지난 행사</h2>
          <ul className="mt-6 border-t border-ink">
            {past.map((e) => (
              <EventRow key={e.date + e.title} e={e} />
            ))}
          </ul>
        </div>
      </section>

      <NextSteps
        title="행사 사진은 갤러리에서 보실 수 있습니다."
        links={[
          { href: "/gallery", label: "갤러리 보기", primary: true },
          { href: "/news", label: "행사 후기" },
        ]}
      />
    </>
  )
}

function EventRow({ e, highlight }: { e: (typeof events)[number]; highlight?: boolean }) {
  const d = dateParts(e.date)
  const inner = (
    <>
      <span className={`flex w-[5.5rem] shrink-0 flex-col items-center justify-center py-2 ${highlight ? "bg-coral-deep text-white" : "bg-paper-2"}`}>
        <span className="font-mono text-[0.72rem] tracking-[0.1em]">{d.y}</span>
        <span className="font-serif text-[1.6rem] font-black leading-none">
          {d.m}.{d.d}
        </span>
        <span className="font-mono text-[0.72rem]">{d.wd}요일</span>
      </span>
      <span className="flex-1">
        <span className="block font-serif text-[1.25rem] font-bold leading-snug">{e.news ? <span className="link-u">{e.title}</span> : e.title}</span>
        <span className="mt-1 block text-[0.95rem] text-muted">
          {e.time} · {e.place}
        </span>
      </span>
      {e.news && (
        <span className="hidden font-mono text-[0.8rem] text-coral-deep sm:block" aria-hidden="true">
          후기 →
        </span>
      )}
    </>
  )
  return (
    <li className="border-b border-line" data-reveal>
      {e.news ? (
        <Link href={`/news/${e.news}`} className="group flex items-center gap-5 py-4">
          {inner}
        </Link>
      ) : (
        <div className="flex items-center gap-5 py-4">{inner}</div>
      )}
    </li>
  )
}
