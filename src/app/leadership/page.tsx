import type { Metadata } from "next"
import { NextSteps, PageIntro, Photo, Portrait } from "@/components/ui"
import { board, boardTerm } from "@/data/site"

export const metadata: Metadata = {
  title: "임원",
  description: "제31대 뉴욕한인세탁협회 임원과 이사진을 소개합니다. 각 지역에서 직접 세탁 비지니스를 운영하는 분들입니다.",
}

export default function LeadershipPage() {
  const leads = board.filter((b) => b.lead)
  const rest = board.filter((b) => !b.lead)
  return (
    <>
      <PageIntro
        kicker={`Leadership · ${boardTerm} 임원`}
        crumb="임원"
        title={`${boardTerm} 세탁협회 임원들을 소개합니다.`}
        lede="모두 각 지역에서 직접 세탁 비지니스를 운영하며, 협회와 회원들의 권익 보호에 누구보다 깊은 관심과 열정을 쏟는 분들입니다. 수고와 격려의 말씀 한마디가 더 열심히 뛰게 합니다."
      />

      <section className="bg-paper" data-theme="light">
        <div className="shell py-20 sm:py-24">
          <ul className="grid gap-10 md:grid-cols-3">
            {leads.map((m, i) => (
              <li key={m.name} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <div className="max-w-[20rem]">
                  <Portrait src={m.photo} alt={`${m.role} ${m.name}`} name={m.name} size={420} />
                </div>
                <p className="mt-5 font-mono text-[0.82rem] tracking-[0.08em] text-coral-deep">{m.role}</p>
                <h2 className="mt-1 text-[2rem] font-black">{m.name}</h2>
                <p className="text-muted">{m.business}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-24 border-t border-ink pt-8 text-[1.6rem] font-bold">부회장 · 이사진</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {rest.map((m, i) => (
              <li key={m.name + m.role} data-reveal style={{ ["--d" as string]: `${(i % 5) * 60}ms` }}>
                <Portrait src={m.photo} alt={`${m.role} ${m.name}`} name={m.name} size={260} />
                <p className="mt-3 font-mono text-[0.78rem] tracking-[0.06em] text-muted">{m.role}</p>
                <h3 className="font-serif text-[1.3rem] font-bold">{m.name}</h3>
                <p className="text-[0.95rem] text-muted">{m.business}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-2" data-theme="light">
        <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:items-center">
          <Photo media="story/board-31" sizes="(max-width: 1024px) 100vw, 640px" className="lg:col-span-7" ratio="16 / 9" caption="제31대 이사회, 2025년 9월 베이사이드" />
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-[1.7rem] font-bold">협회 일에 함께해 주세요.</h2>
            <p className="mt-4 text-muted">협회는 회원 권익을 위해 함께 일할 봉사자(임원)를 늘 기다립니다. 관심 있는 회원은 협회로 연락 주세요.</p>
          </div>
        </div>
      </section>

      <NextSteps
        title="임원진에게 의견을 전하고 싶으신가요?"
        links={[
          { href: "/contact", label: "문의하기", primary: true },
          { href: "/history#presidents", label: "역대 협회장" },
        ]}
      />
    </>
  )
}
