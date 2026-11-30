import type { Metadata } from "next"
import { NextSteps, PageIntro } from "@/components/ui"
import { partners } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/partners" },
  title: "협력업체",
  description: "장비, 보일러, 서플라이, 보험, 법률, 회계. 뉴욕한인세탁협회와 함께 비지니스를 키워가는 협력업체 연락처입니다.",
}

const tel = (p: string) => `tel:+1${p.replace(/\D/g, "")}`

export default function PartnersPage() {
  return (
    <>
      <PageIntro
        kicker="Partners · 협력업체"
        crumb="협력업체"
        title="상생"
        lede="자신만이 아니라 다른 사람(업체)의 소중함을 인정하고, 자신의 권리와 똑같이 이들의 권리도 존중하며 서로 도우면서 함께 살아감. 세탁협회와 함께 비지니스를 키워가는 업체를 소개합니다."
      />
      <section className="bg-paper" data-theme="light">
        <div className="shell py-16 sm:py-24">
          <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((p, i) => (
              <li key={p.name} className="flex flex-col border-b border-r border-line p-6 sm:p-8" data-reveal style={{ ["--d" as string]: `${(i % 3) * 70}ms` }}>
                <p className="font-mono text-[0.8125rem] tracking-[0.1em] text-blue">{p.kind}</p>
                <h2 className="mt-2 font-serif text-[1.45rem] font-bold leading-snug">{p.name}</h2>
                <ul className="mt-3 flex-1 space-y-1 text-[0.97rem] text-muted">
                  {p.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                  {p.contact && <li className="text-ink">{p.contact}</li>}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.phones.map((ph) => (
                    <a key={ph} href={tel(ph)} className="inline-flex min-h-[2.75rem] items-center border border-ink px-4 font-mono text-[0.9rem] transition-colors hover:bg-ink hover:text-paper" aria-label={`${p.name} 전화 ${ph}`}>
                      {ph}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[44rem] text-[0.95rem] text-muted">협력업체 정보는 각 업체가 제공한 내용입니다. 협력업체로 함께하고 싶으신 업체는 협회로 연락 주세요.</p>
        </div>
      </section>
      <NextSteps title="협력업체로 함께하고 싶으신가요?" links={[{ href: "/contact", label: "협회에 문의하기", primary: true }]} />
    </>
  )
}
