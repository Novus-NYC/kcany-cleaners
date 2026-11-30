import type { Metadata } from "next"
import ScrollSpy from "@/components/ScrollSpy"
import Link from "next/link"
import { PageIntro } from "@/components/ui"
import { formatDate, getNews, getResource, resourceHref } from "@/data/content"
import { contact, help, partners } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/help" },
  title: "도움받기",
  description: "티켓을 받았을 때, 보일러 인스펙션, 보험 퇴출, 최저임금과 노동법, 라이센스 갱신까지. 상황별로 협회 자료와 연락처를 정리했습니다.",
}

const tel = (p: string) => `tel:+1${p.replace(/\D/g, "")}`

export default function HelpPage() {
  return (
    <>
      <PageIntro
        kicker="Help · 도움받기"
        crumb="도움받기"
        title={"무엇을\n도와드릴까요?"}
        lede="지금 겪고 계신 상황을 고르세요. 협회가 그동안 정리한 자료와 경험, 도움이 되는 연락처를 한곳에 모았습니다. 잘 모르시겠으면 바로 전화 주세요."
        aside={
          <div className="hangtag lg:ml-auto">
            <p className="text-center font-mono text-[0.85rem] tracking-[0.12em] text-muted">협회 대표전화</p>
            <a href={contact.phoneHref} className="group mt-2 flex items-center justify-center gap-3 font-serif text-[2.2rem] font-black text-ink">
              <span className="link-u">{contact.phoneDisplay}</span>
              <span aria-hidden="true" className="font-sans text-[1.4rem] text-blue transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <div className="perf my-4 text-ink" aria-hidden="true" />
            <p className="text-center text-[0.95rem] text-muted">
              카카오톡 ID {contact.kakaoId}
              <br />
              <a href={contact.emailHref} className="break-all underline underline-offset-4">
                {contact.email}
              </a>
            </p>
          </div>
        }
      />

      <section className="bg-paper" data-theme="light">
        <div className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-12">
          {/* situation index */}
          <ScrollSpy label="상황 목록" />
          <nav aria-label="상황 목록" className="lg:col-span-4">
            <ol className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
              {help.map((h, i) => (
                <li key={h.id} className="border-b border-line first:border-t first:border-ink">
                  <a href={`#${h.id}`} className="group flex items-baseline gap-3 py-3.5">
                    <span className="font-mono text-[0.85rem] text-blue">{i + 1}</span>
                    <span className="link-u font-semibold leading-snug">{h.q}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-16 lg:col-span-8">
            {help.map((h, i) => {
              const docs = h.docs.map((d) => getResource(d.cat, d.uid)).filter((d): d is NonNullable<typeof d> => !!d)
              const posts = (h.news ?? []).map(getNews).filter((p): p is NonNullable<typeof p> => !!p)
              const people = (h.partners ?? []).map((n) => partners.find((p) => p.name === n)).filter((p): p is NonNullable<typeof p> => !!p)
              return (
                <article key={h.id} id={h.id} className="scroll-mt-[calc(var(--nav-h)+1.5rem)] border-t-2 border-ink pt-8" data-reveal>
                  <p className="font-mono text-[0.85rem] text-blue">상황 {i + 1}</p>
                  <h2 className="mt-2 text-[1.75rem] font-bold leading-snug sm:text-[2.1rem]">{h.q}</h2>
                  <div className="prose-ko mt-5 max-w-[42rem] text-[1.08rem] leading-[1.85]">
                    {h.know.map((k) => (
                      <p key={k}>{k}</p>
                    ))}
                  </div>

                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    {docs.length > 0 && (
                      <div>
                        <h3 className="font-sans text-[1rem] font-semibold">협회 자료</h3>
                        <ul className="mt-3 divide-y divide-line border-y border-line">
                          {docs.map((d) => (
                            <li key={`${d.category}-${d.uid}`}>
                              <Link href={resourceHref(d.category, d.uid)} className="group flex items-baseline justify-between gap-4 py-3">
                                <span className="link-u">{d.title}</span>
                                <span aria-hidden="true" className="text-blue transition-transform group-hover:translate-x-1">
                                  →
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="space-y-8">
                      {posts.length > 0 && (
                        <div>
                          <h3 className="font-sans text-[1rem] font-semibold">관련 협회 활동</h3>
                          <ul className="mt-3 divide-y divide-line border-y border-line">
                            {posts.map((p) => (
                              <li key={p.slug}>
                                <Link href={`/news/${p.slug}`} className="flex gap-3 py-3">
                                  <span className="w-[6.5rem] shrink-0 font-mono text-[0.8rem] text-muted">{p.eventDate && formatDate(p.eventDate)}</span>
                                  <span className="link-u">{p.title}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {people.length > 0 && (
                        <div>
                          <h3 className="font-sans text-[1rem] font-semibold">도움이 되는 협력업체</h3>
                          <ul className="mt-3 space-y-2">
                            {people.map((p) => (
                              <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-2">
                                <span>
                                  {p.name} <span className="text-[0.9rem] text-muted">{p.kind}</span>
                                </span>
                                <a href={tel(p.phones[0])} className="font-mono text-[0.9rem] underline underline-offset-4">
                                  {p.phones[0]}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {h.email ? (
                      <a href={`${contact.emailHref}?subject=${encodeURIComponent(h.email.subject)}`} className="btn btn-primary">
                        {h.email.label} <span className="arrow" aria-hidden="true">→</span>
                      </a>
                    ) : (
                      <a href={contact.phoneHref} className="btn btn-primary">
                        협회에 전화하기 <span className="arrow" aria-hidden="true">→</span>
                      </a>
                    )}
                    <a href="#main" className="btn btn-ghost">
                      다른 상황 보기
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink text-steam" data-theme="dark">
        <div className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-[1.9rem] font-bold sm:text-[2.4rem]">여기에 없는 일이라도 괜찮습니다.</h2>
            <p className="mt-4 max-w-[36rem] text-steam/80">세탁 비지니스가 어려움에 부딪혔을 때 협회는 회원들의 대변자가 되겠습니다. 편하게 연락 주세요.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a href={contact.phoneHref} className="btn btn-primary">
              전화 {contact.phoneDisplay}
            </a>
            <Link href="/contact" className="btn btn-ghost">
              이메일로 문의
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
