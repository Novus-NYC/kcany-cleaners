import type { Metadata } from "next"
import { NextSteps, PageIntro, Photo, Tag } from "@/components/ui"
import { contact, dues, insuranceProgram } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/membership" },
  title: "회원 가입 · 협회비",
  description: "2027년 뉴욕한인세탁협회 협회비 납부 안내. Zelle 또는 체크로 KCANY Foundation Inc.에 납부하실 수 있습니다. 가게보험, 종업원 상해보험 공동가입도 안내합니다.",
}

export default function MembershipPage() {
  return (
    <>
      <PageIntro
        kicker={`Membership · ${dues.currentYear}`}
        crumb="회원 가입 · 협회비"
        title={`${dues.currentYear}년 협회비\n납부 안내`}
        lede={`협회비는 회원들의 권익보호를 위한 협회 운영에 가장 기본이 되는 경비입니다. 회원 여러분의 적극적인 참여로 ${dues.currentYear}년에도 함께 힘을 모아 더 나은 한 해를 만들어 갑시다.`}
        aside={
          /* claim-ticket styled payment card */
          <div id="dues" className="relative scroll-mt-[calc(var(--nav-h)+1rem)] bg-paper text-ink" style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)" }}>
            <div className="flex flex-wrap items-center justify-between gap-x-4 bg-sky px-6 py-3 font-mono text-[0.8rem] tracking-[0.12em]">
              <span>KCANY · DUES {dues.currentYear}</span>
              <span aria-hidden="true" className="whitespace-nowrap">No. {dues.currentYear}</span>
            </div>
            <dl className="space-y-5 p-6">
              <div>
                <dt className="font-mono text-[0.8125rem] tracking-[0.14em] text-muted">ZELLE로 보내실 곳</dt>
                <dd className="mt-1 font-serif text-[1.6rem] font-bold">{dues.zelleTo}</dd>
                <dd className="text-muted">{dues.payee}</dd>
              </div>
              <div className="perf text-ink" aria-hidden="true" />
              <div>
                <dt className="font-mono text-[0.8125rem] tracking-[0.14em] text-muted">체크 보내실 곳</dt>
                <dd className="mt-1 font-semibold">{dues.payee}</dd>
                <dd className="text-muted">{dues.checkAddress}</dd>
              </div>
              {dues.amount && (
                <div>
                  <dt className="font-mono text-[0.8125rem] tracking-[0.14em] text-muted">협회비</dt>
                  <dd className="mt-1 font-semibold">{dues.amount}</dd>
                </div>
              )}
            </dl>
            <p className="border-t border-line px-6 py-4 text-[0.92rem] text-muted">
              금액과 가입 문의: <a href={contact.phoneHref} className="link-u text-ink">{contact.phoneDisplay}</a>
            </p>
          </div>
        }
      />

      <section className="bg-paper" data-theme="light" aria-labelledby="steps-title">
        <div className="shell pt-20 sm:pt-28">
          <h2 id="steps-title" className="text-[2rem] font-bold sm:text-[2.6rem]" data-reveal>
            가입은 세 단계면 됩니다.
          </h2>
          <ol className="mt-10 grid gap-px bg-ink/15 md:grid-cols-3">
            {[
              { t: "전화나 카카오톡으로 연락", b: `대표전화 ${contact.phoneDisplay} 또는 카카오톡 ID ${contact.kakaoId}로 가입 의사를 알려 주세요. 업소명과 연락처를 확인합니다.`, a: { href: contact.phoneHref, label: "전화하기" } },
              { t: "협회비 납부", b: `Zelle(${dues.zelleTo}) 또는 체크로 ${dues.payee}에 보내 주세요. 금액은 전화로 안내해 드립니다.`, a: { href: "#dues", label: "납부 방법 보기" } },
              { t: "소식 받고 함께하기", b: "세미나, 모임, 규정 변경 소식을 카카오톡으로 받아 보세요. 궁금한 일은 언제든 협회에 물어보시면 됩니다.", a: { href: "/help", label: "도움받기 보기" } },
            ].map((step, i) => (
              <li key={step.t} className="flex flex-col bg-paper p-6 sm:p-8" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <span className="font-serif text-[3rem] font-black leading-none text-blue">{i + 1}</span>
                <h3 className="mt-4 font-sans text-[1.25rem] font-semibold">{step.t}</h3>
                <p className="mt-2 flex-1 text-muted">{step.b}</p>
                <a href={step.a.href} className="mt-5 inline-flex items-center gap-2 font-semibold underline underline-offset-4">
                  {step.a.label} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper" data-theme="light">
        <div className="shell py-20 sm:py-28">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="text-[2rem] font-bold sm:text-[2.6rem] lg:col-span-5" data-reveal>
              협회비는 이렇게 쓰입니다.
            </h2>
            <p className="text-muted lg:col-span-6 lg:col-start-7">협회는 회원들의 자발적인 후원으로 운영됩니다. {dues.promise}</p>
          </div>
          <ol className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {dues.uses.map((u, i) => (
              <li key={u.title} className="bg-paper p-6" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                <span className="font-mono text-[0.85rem] text-blue">{i + 1}</span>
                <h3 className="mt-3 font-sans text-[1.15rem] font-semibold leading-snug">{u.title}</h3>
                <p className="mt-2 text-[0.97rem] text-muted">{u.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink text-steam" data-theme="dark" id="insurance">
        <div className="shell grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Tag>공동구매</Tag>
            <h2 className="mt-5 text-[2rem] font-bold sm:text-[2.6rem]" data-reveal>
              {insuranceProgram.title}
            </h2>
            <p className="mt-4 font-serif text-[1.25rem] text-sky">{insuranceProgram.lede}</p>
            <div className="prose-ko mt-6 text-steam/80">
              {insuranceProgram.body.map((b) => (
                <p key={b}>{b}</p>
              ))}
            </div>
            <div className="mt-8 border-l-2 border-sky pl-5">
              <p className="font-semibold">{insuranceProgram.action}</p>
              <a href={`${contact.emailHref}?subject=${encodeURIComponent("보험 공동가입 Policy 제출")}`} className="link-u mt-1 inline-block text-sky">
                {contact.email}
              </a>
            </div>
          </div>
          <Photo media="story/dinner-2024" sizes="(max-width: 1024px) 100vw, 520px" className="lg:col-span-5 lg:col-start-8" ratio="4 / 3" caption="2024년 4월 세탁인 모임. 함께 모일수록 혜택이 커집니다." />
        </div>
      </section>

      <section className="bg-paper-2" data-theme="light">
        <div className="shell grid gap-10 py-20 lg:grid-cols-3">
          {[
            ["처음 가입하시나요?", "협회 대표전화나 카카오톡으로 연락 주시면 가입 절차를 안내해 드립니다."],
            ["봉사자(임원) 모집", "협회 일에 동참하실 봉사자를 늘 기다립니다. 회원 권익을 위해 함께 뛰어 주세요."],
            ["카카오톡으로 소식 받기", `카카오톡 ID ${contact.kakaoId}. 행사와 규정 변경 소식을 빠르게 받아보세요.`],
          ].map(([t, b]) => (
            <div key={t} data-reveal>
              <h3 className="font-sans text-[1.2rem] font-semibold">{t}</h3>
              <p className="mt-2 text-muted">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <NextSteps
        title="함께하면 더 큰 힘이 됩니다."
        links={[
          { href: contact.phoneHref, label: `전화 ${contact.phoneDisplay}`, primary: true },
          { href: "/contact", label: "온라인 문의" },
        ]}
      />
    </>
  )
}
