import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { NextSteps, PageIntro } from "@/components/ui"
import DocActions from "@/components/DocActions"
import ResourceFilter from "@/components/ResourceFilter"
import { formatDate, resourceCategories, resources, topics, topicsOf } from "@/data/content"
import { contact } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/resources" },
  title: "자료실",
  description: "Right to Know, DEP CATS, 보일러 관리, 최저임금, 노동법, 웻크린 가이드. 뉴욕 세탁업소 운영에 필요한 자료를 한국어로 정리했습니다.",
}

export default function ResourcesPage() {
  const chips = topics.map((t) => ({ key: t.key, label: t.label, count: resources.filter((r) => topicsOf(r).includes(t.key)).length })).filter((t) => t.count > 0)
  return (
    <>
      <PageIntro
        kicker="Resources · 자료실"
        crumb="자료실"
        title={"알아야 지킬 수\n있습니다."}
        lede="정부 규정은 자주 바뀌고, 안내는 대부분 영어입니다. 협회가 회원들을 위해 꼭 필요한 내용을 한국어로 풀어 정리했습니다."
        aside={
          <div className="hangtag !max-w-[22rem] !pb-4 lg:ml-auto">
          <p className="text-center font-mono text-[0.85rem] tracking-[0.1em] text-muted">자료 {resources.length}건 · 분류별 보기</p>
          <div className="perf my-3 text-ink" aria-hidden="true" />
          <nav aria-label="자료 분류" className="grid divide-y divide-line">
            {resourceCategories.map((c) => (
              <a key={c.key} href={`#${c.key}`} className="group flex items-baseline justify-between px-1 py-3">
                <span className="font-serif text-[1.3rem] font-bold">
                  <span className="link-u">{c.label}</span>
                  <span aria-hidden="true" className="ml-2 inline-block text-blue transition-transform duration-300 group-hover:translate-y-1">↓</span>
                </span>
                <span className="font-mono text-[0.85rem] text-muted">{resources.filter((r) => r.category === c.key).length}건</span>
              </a>
            ))}
          </nav>
          </div>
        }
      />

      <section className="bg-paper" data-theme="light">
        <div className="shell py-14 sm:py-20">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border border-ink/20 bg-white p-5 no-print">
            <p className="text-[1.05rem]">
              <strong>어떤 상황인지 아시나요?</strong> 티켓, 보일러, 보험, 노동법 등 상황별로 정리한 안내부터 보세요.
            </p>
            <Link href="/help" className="btn btn-primary">
              상황별 도움받기 <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <ResourceFilter topics={chips} />
          {resourceCategories.map((c) => (
            <section key={c.key} id={c.key} className="mt-14 first:mt-8" data-resource-group>
              <div className="grid gap-4 border-b border-ink pb-4 lg:grid-cols-12 lg:items-end">
                <h2 className="text-[2rem] font-black lg:col-span-4">
                  {c.label} <span className="font-mono text-[0.8rem] font-normal uppercase tracking-[0.12em] text-muted">{c.en}</span>
                </h2>
                <p className="text-muted lg:col-span-7 lg:col-start-6">{c.blurb}</p>
              </div>
              <ul>
                {resources
                  .filter((r) => r.category === c.key)
                  .map((r) => (
                    <li key={r.uid} id={`doc-${r.category}-${r.uid}`} className="border-b border-line" data-resource={`${r.title} ${r.body.join(" ")}`.toLowerCase()} data-topics={topicsOf(r).join(" ")}>
                      <details className="group">
                        <summary className="flex cursor-pointer list-none items-baseline gap-4 py-4 [&::-webkit-details-marker]:hidden">
                          <span className="w-[6.5rem] shrink-0 font-mono text-[0.8rem] text-muted">{formatDate(r.date)}</span>
                          <span className="flex-1 font-semibold leading-snug group-open:text-blue">{r.title}</span>
                          <span aria-hidden="true" className="font-mono text-[1.1rem] transition-transform duration-300 group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <div className="pb-8 sm:pl-[7.5rem]">
                          <div className="max-w-[44rem] space-y-3 text-[1rem] leading-[1.85] text-ink/85">
                            {r.body.map((line, k) => (
                              <p key={k}>{line}</p>
                            ))}
                          </div>
                          <DocActions target={`doc-${r.category}-${r.uid}`} anchor={`doc-${r.category}-${r.uid}`} className="mt-6" />
                          {r.images.length > 0 && (
                            <div className="mt-6 grid max-w-[44rem] gap-4 sm:grid-cols-2">
                              {r.images.map((im, k) => (
                                <a key={im.src} href={im.src} target="_blank" rel="noopener noreferrer" className="block border border-line bg-white">
                                  <Image src={im.src} alt={`${r.title} 자료 이미지 ${k + 1}`} width={im.w} height={im.h} sizes="(max-width: 640px) 100vw, 350px" className="h-auto w-full" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </details>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
          <p className="mt-12 max-w-[44rem] text-[0.95rem] text-muted">
            자료는 작성 당시 기준이며 규정은 바뀔 수 있습니다. 최신 내용이나 원본 서류가 필요하시면 협회({contact.phoneDisplay})로 문의해 주세요.
          </p>
        </div>
      </section>

      <NextSteps
        title="세미나에서 직접 배우세요."
        body="Right to Know 보고, CATS, 라이센스 접수는 세미나 현장에서 함께 진행하기도 합니다."
        links={[
          { href: "/events", label: "행사 일정", primary: true },
          { href: "/contact", label: "자료 문의" },
        ]}
      />
    </>
  )
}
