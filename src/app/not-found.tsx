import type { Metadata } from "next"
import Link from "next/link"
import { contact, org } from "@/data/site"

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  description: "찾으시는 페이지가 없습니다. 홈, 자료실, 문의 페이지에서 다시 찾아보세요.",
  robots: { index: false },
}

/** A dry-cleaning claim ticket whose garment can't be found: the trade's own 404. */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden bg-paper-2 pb-10 pt-nav text-ink" data-theme="light">
      <div className="shell grid items-center gap-14 py-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="tag">번호표 No. 404</p>
          <h1 className="mt-6 text-[2.4rem] font-black leading-[1.18] sm:text-[3.4rem]">
            이 번호표의 페이지는
            <br />
            찾을 수 없습니다.
          </h1>
          <p className="mt-5 max-w-[34rem] text-[1.1rem] text-muted">
            주소가 바뀌었거나 정리된 페이지일 수 있습니다. 찾으시는 내용이 있으면 협회로 전화 주세요. 사무실에서 직접 찾아 드립니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              홈으로 <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/resources" className="btn btn-ghost">
              자료실에서 찾기
            </Link>
            <a href={contact.phoneHref} className="btn btn-ghost">
              전화 {contact.phoneDisplay}
            </a>
          </div>
        </div>

        {/* the ticket itself: decorative, its information is already in the copy */}
        <div className="flex justify-center lg:col-span-5 lg:col-start-8" aria-hidden="true">
          <div className="ticket">
            <div className="ticket-stub">
              <span className="font-mono text-[0.8125rem] tracking-[0.14em]">CLAIM CHECK</span>
              <span className="mt-1 font-serif text-[4.6rem] font-black leading-none">404</span>
            </div>
            <div className="perf my-1 text-ink" />
            <div className="ticket-body">
              <p className="font-serif text-[1.15rem] font-bold">{org.nameKo}</p>
              <dl className="mt-4 grid grid-cols-[4.5rem_1fr] gap-y-2 font-mono text-[0.82rem] [&_dt]:text-muted">
                <dt>품목</dt>
                <dd>요청하신 페이지</dd>
                <dt>맡긴 곳</dt>
                <dd>kcany.org</dd>
                <dt>상태</dt>
                <dd className="ticket-stamp">찾을 수 없음</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
