import type { Metadata } from "next"
import { ArrowLink, NextSteps, PageIntro, Photo } from "@/components/ui"
import { contact, org, pillars, together } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "협회소개",
  description: "1978년에 창립된 뉴욕한인세탁협회는 뉴욕에서 가장 오래되고 유서 깊은 한인 협회 중 하나입니다. 대변, 교육, 친목, 상생으로 회원 업소와 함께합니다.",
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About · 협회소개"
        crumb="협회소개"
        title={"우리에게는\n견뎌낸 저력이\n있습니다."}
        lede="여러 번의 경제 위기와 팬데믹, 이어지는 경기 침체 속에서도 뉴욕의 한인 세탁인들은 잘 견뎌왔습니다. 협회는 그 곁에서 회원들의 대변자가 되어 왔습니다."
        aside={<Photo media="story/inauguration-2021" sizes="(max-width: 1024px) 100vw, 480px" ratio="4 / 3" caption="2021년 세탁인의 밤 및 제30대 회장 이취임식" priority mount="tape" tag={<><b>2021</b>세탁인의 밤</>} />}
      />

      {/* story, editorial two-column */}
      <section className="bg-paper" data-theme="light">
        <div className="shell grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker text-muted">Since {org.founded.year}</p>
            <p className="mt-4 font-serif text-[5.5rem] font-black leading-none text-ink sm:text-[7rem]" data-reveal>
              {org.founded.year}
            </p>
            <p className="mt-3 font-mono text-[0.85rem] text-muted">
              {org.founded.label} · {org.foundedNote}
            </p>
          </div>
          <div className="prose-ko max-w-[40rem] text-[1.1rem] leading-[1.9] lg:col-span-7 lg:col-start-6">
            <p data-reveal>
              1978년에 창립된 뉴욕한인세탁협회는 뉴욕에서 가장 오래되고 유서 깊은 협회 중 하나입니다. 1980~90년대까지 세탁업은 한인 비지니스 중 가장 인기 있는 업종 가운데 하나였고, 많은 분들이 세탁업에 뛰어들어 뉴욕시 전체 점유율을 {org.shareLabel}까지 끌어올리는 급성장을 이루어 냈습니다.
            </p>
            <p data-reveal>그 점유율은 지금까지 이어지고 있으며, 한인 사회에서도 여전히 큰 영향력을 갖고 있습니다. 현재 {org.ownersLabel} 한인 오너들이 뉴욕시 일원에서 비지니스를 하며 카카오톡 같은 SNS로 정보를 나누고 어려움을 함께 풀어갑니다.</p>
            <p data-reveal className="border-l-2 border-blue pl-5 font-serif text-[1.3rem] leading-[1.7]">
              세탁 비지니스가 힘들고 어려움에 봉착했을 때 협회는 언제나 선봉장에 서서 회원들의 대변자가 되겠습니다. 언제나 열린 마음으로 회원들의 권익을 위해 봉사하겠습니다.
            </p>
          </div>
        </div>
      </section>

      {/* four pillars as a ledger */}
      <section className="bg-paper-2" data-theme="light" id="what-we-do">
        <div className="shell py-20 sm:py-28">
          <p className="kicker text-muted">What we do</p>
          <h2 className="mt-3 text-[2rem] font-bold sm:text-[2.8rem]" data-reveal>
            세탁협회가 하는 일
          </h2>
          <p className="mt-4 max-w-[40rem] text-muted">협회는 회원들의 비지니스에 대한 이해와 권익 보호, 그리고 세탁 비지니스를 대외적으로 알리는 일을 하고 있습니다.</p>
          <ol className="mt-12 border-t border-ink">
            {pillars.map((p, i) => (
              <li key={p.key} className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8" data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}>
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-[0.85rem] text-blue">{i + 1}</span>
                  <div>
                    <h3 className="text-[1.9rem] font-black">{p.title}</h3>
                    <p className="font-mono text-[0.8125rem] uppercase tracking-[0.14em] text-muted">{p.en}</p>
                  </div>
                </div>
                <p className="font-serif text-[1.2rem] font-bold leading-snug md:col-span-3">{p.lede}</p>
                <p className="text-muted md:col-span-5">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* education + events with photos */}
      <section className="bg-paper" data-theme="light">
        <div className="shell grid gap-16 py-20 sm:py-28 lg:grid-cols-2">
          <article>
            <Photo media="story/seminar-2024" sizes="(max-width: 1024px) 100vw, 600px" ratio="3 / 2" caption="2024년 2월 세미나, 민주평통 후러싱 사무실" />
            <h3 className="mt-8 text-[1.6rem] font-bold">교육과 세미나</h3>
            <p className="mt-3 text-muted">
              협회는 매년 2월 중순 RIGHT TO KNOW 보고 준비를 위한 세미나를 열고, CATS Program 세미나도 꾸준히 진행합니다. 회원들이 인터넷 같은 IT 환경에 더 쉽게 적응하도록 돕는 교육입니다. 장비 운영, 셀프 수리, 서류 작성 같은 직능 교육은 비지니스를 안전하고 효율적으로 운영하기 위한 필수 교육입니다.
            </p>
            <ArrowLink href="/resources" className="mt-5">
              자료실 보기
            </ArrowLink>
          </article>
          <article>
            <Photo media="story/golf-2021" sizes="(max-width: 1024px) 100vw, 600px" ratio="3 / 2" caption="2021년 세탁협회 골프대회, Pineridge Golf Course" />
            <h3 className="mt-8 text-[1.6rem] font-bold">회원을 위한 행사</h3>
            <p className="mt-3 text-muted">
              골프와 낚시, 야유회를 통해 회원 간의 단결과 단합을 위한 행사를 매년 진행합니다. 2021년에는 낚시대회를, 2022년에는 팬데믹을 잘 이겨낸 회원들을 위해 야유회와 만찬을 열어 많은 호응을 받았습니다.
            </p>
            <ArrowLink href="/events" className="mt-5">
              행사 일정 보기
            </ArrowLink>
          </article>
        </div>
      </section>

      {/* together trio */}
      <section className="bg-ink text-steam" data-theme="dark">
        <div className="shell grid gap-10 py-20 sm:py-24 md:grid-cols-3">
          {together.map((t, i) => (
            <div key={t.title} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <div className="perf text-steam" aria-hidden="true" />
              <h3 className="mt-6 text-[1.6rem] font-bold text-sky">{t.title}</h3>
              <p className="mt-4 text-steam/80">{t.body}</p>
            </div>
          ))}
        </div>
      </section>

      <NextSteps
        title="협회와 함께해 주세요."
        body="궁금한 점이 있으시면 언제든 연락 주세요. 협회는 회원들의 권익 보호를 위해 노력하고 있습니다."
        links={[
          { href: "/membership", label: "회원 가입 · 협회비", primary: true },
          { href: contact.phoneHref, label: `전화 ${contact.phoneDisplay}` },
        ]}
      />
    </>
  )
}
