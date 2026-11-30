import type { Metadata } from "next"
import ContactForm from "@/components/ContactForm"
import { PageIntro } from "@/components/ui"
import { contact } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "문의",
  description: "뉴욕한인세탁협회 연락처. 1332 Nostrand Ave., Brooklyn, NY 11226 · 929-502-8322 · kcany.org@gmail.com",
}

export default function ContactPage() {
  const rows = [
    { k: "CALL US", v: contact.phoneDisplay, href: contact.phoneHref, note: "협회 대표전화" },
    { k: "EMAIL", v: contact.email, href: contact.emailHref, note: "보험 Policy, 서류 문의" },
    { k: "LOCATION", v: contact.addressLine, href: contact.mapsHref, note: "체크 우편 주소", external: true },
    { k: "KAKAOTALK", v: `ID ${contact.kakaoId}`, note: "행사 · 규정 소식" },
  ]
  return (
    <>
      <PageIntro
        kicker="Contact · 문의"
        crumb="문의"
        title="언제든 연락 주세요."
        lede="협회는 회원들의 권익 보호를 위해 노력하고 있습니다. 궁금한 사항이 있으시면 전화, 이메일, 카카오톡으로 편하게 연락 주세요."
      />
      <section className="bg-paper" data-theme="light">
        <div className="shell grid gap-16 py-16 sm:py-24 lg:grid-cols-12">
          <ul className="border-t border-ink lg:col-span-6">
            {rows.map((r) => (
              <li key={r.k} className="border-b border-line py-6" data-reveal>
                <p className="font-mono text-[0.8125rem] tracking-[0.14em] text-muted">{r.k}</p>
                {r.href ? (
                  <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`mt-1 inline-block font-serif ${r.k === "EMAIL" ? "break-all" : ""} text-[1.5rem] font-bold sm:text-[1.8rem]`}>
                    <span className="link-u">{r.v}</span>
                  </a>
                ) : (
                  <p className="mt-1 font-serif text-[1.5rem] font-bold sm:text-[1.8rem]">{r.v}</p>
                )}
                <p className="mt-1 text-[0.95rem] text-muted">{r.note}</p>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-[1.6rem] font-bold">이메일로 문의하기</h2>
            <p className="mt-2 text-[0.97rem] text-muted">아래 내용을 작성하시면 사용 중인 이메일 앱에서 협회 주소로 메일이 준비됩니다. 보통 며칠 안에 답변드립니다.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
