import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import CountUp from "@/components/CountUp"
import SplitWords from "@/components/SplitWords"
import StoryScene, { type StorySlide } from "@/components/story/StoryScene"
import { ArrowLink, Photo, Tag } from "@/components/ui"
import { excerpt, formatDate, img, news } from "@/data/content"
import { board, contact, dues, help, insuranceProgram, nextGathering, org, partners } from "@/data/site"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const years = new Date().getFullYear() - org.founded.year

/** One photograph per chapter. tone = archive duotone, focus = crop focal point (x, y up). */
const slides: StorySlide[] = (
  [
    { key: "story/newyear-2025", year: "2025", caption: "세탁인 신년파티 · 120여 명이 함께했습니다", tone: 0, focus: [0.5, 0.5] },
    { key: "story/archive-seminar", year: "옛 사진", caption: "초창기 협회 세미나 · 협회 스크랩북에서", tone: 0.85, focus: [0.5, 0.62] },
    { key: "story/press-2023", year: "2023", caption: "소상공인 지원법안 기자회견 · 플러싱의 세탁소 앞", tone: 0, focus: [0.5, 0.5] },
    { key: "story/golf-2021", year: "2021", caption: "세탁협회 골프대회 · 100여 명이 함께했습니다", tone: 0, focus: [0.5, 0.5] },
    { key: "story/sbs-2024", year: "2024", caption: "시정부 간담회 · 회원 업소의 목소리를 전했습니다", tone: 0, focus: [0.5, 0.5] },
    { key: "story/newyear-2026", year: "2026", caption: "신년모임 · 새 이사진과 함께 2027년으로", tone: 0, focus: [0.5, 0.55] },
  ] as const
).map((d) => {
  const m = img(d.key)
  return { src: m.src, w: m.w, h: m.h, alt: m.alt, year: d.year, caption: d.caption, tone: d.tone, focus: [d.focus[0], d.focus[1]] as [number, number] }
})

const card = "max-lg:rounded-sm max-lg:bg-ink max-lg:p-5 max-lg:ring-1 max-lg:ring-line-dark"

/** Still photograph for this chapter: shown without JS, without WebGL, or with reduced motion. */
function StillPrint({ index }: { index: number }) {
  const s = slides[index]
  return (
    <figure className={`story-static press-print ${index === 0 ? "press-now" : ""}`} data-reveal={index === 0 ? undefined : "print"}>
      <Image src={s.src} alt={s.alt} fill sizes="(max-width: 1023px) 100vw, 54vw" quality={72} priority={index === 0} className="object-cover" style={s.tone ? { filter: "grayscale(1) sepia(0.35)" } : undefined} />
      <figcaption className="story-cap is-in">
        <span className="cap-year">{s.year}</span>
        <span className="cap-text">{s.caption}</span>
      </figcaption>
    </figure>
  )
}

function Chapter({ children, index, hero }: { children: React.ReactNode; index: number; hero?: boolean }) {
  return (
    <div className="chapter" data-chapter={index} id={`chapter-${index}`} tabIndex={-1}>
      <StillPrint index={index} />
      <div className="shell relative grid w-full lg:grid-cols-12">
        <div className={`relative lg:col-span-5 ${card}`}>
          <p className="sr-only">사진: {slides[index].alt}</p>
          {children}
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const lead = news[0]
  const more = news.slice(1, 4)
  const president = board[0]

  return (
    <>
      <StoryScene label="뉴욕한인세탁협회 이야기" chapters={["시작", "1978", "뉴욕", "함께", "대변", "2027"]} slides={slides}>
        {/* 0 · HERO */}
        <Chapter index={0} hero>
          <p className="kicker text-muted-dark max-lg:hidden">{org.nameEn}</p>
          <h1 className="text-[2.25rem] font-black leading-[1.12] sm:text-[3.2rem] lg:mt-5 lg:text-[3.3rem] xl:text-[3.9rem]">
            <SplitWords text={"뉴욕 한인 세탁인의 곁에,\n1978년부터."} accentLine={1} />
          </h1>
          <p className="mt-6 max-w-[34rem] text-[1.1rem] leading-[1.8] text-steam/85 sm:text-[1.2rem]">
            뉴욕한인세탁협회는 뉴욕시 일원 {org.ownersLabel} 한인 세탁업소의 권익을 대변하고, 규제 대응과 교육, 보험과 공동구매, 친목까지 함께 챙깁니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/membership" className="btn btn-primary">
              {dues.currentYear}년 협회비 납부 <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/about" className="btn btn-ghost">
              협회 소개
            </Link>
          </div>
          <p className="mt-10 hidden items-center gap-3 font-mono text-[0.875rem] tracking-[0.08em] text-steam/80 lg:flex">
            <span className="inline-block h-8 w-[1.5px] bg-sky" aria-hidden="true" />
            스크롤하여 {years}년의 이야기 보기
          </p>
        </Chapter>

        {/* 1 · 1978 */}
        <Chapter index={1}>
          <Tag>No. {org.founded.label}</Tag>
          <h2 className="mt-5 text-[2rem] font-bold leading-[1.2] sm:text-[2.8rem]">발기총회에서 시작된 이름</h2>
          <p className="mt-5 text-steam/85">
            1978년 4월 15일, 뉴욕 Dry Cleaners 협의회 발기총회. 제1대 이용범 회장과 함께 출발한 협회는 31대에 걸쳐 회장단을 이어오며, 뉴욕에서 가장 오래되고 유서 깊은 한인 협회 중 하나가 되었습니다.
          </p>
        </Chapter>

        {/* 2 · the city */}
        <Chapter index={2}>
          <Tag>뉴욕시 일원</Tag>
          <h2 className="mt-5 text-[2rem] font-bold leading-[1.2] sm:text-[2.8rem]">뉴욕시 곳곳의 {org.ownersLabel} 한인 세탁업소</h2>
          <p className="mt-5 text-steam/85">
            1980~90년대 많은 한인들이 세탁업에 뛰어들며 뉴욕시 세탁업 점유율을 {org.shareLabel}까지 끌어올렸고, 그 저력은 지금도 이어지고 있습니다. 회원들은 카카오톡으로 정보를 나누며 서로의 어려움을 함께 풀어갑니다.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line-dark pt-5">
            <div>
              <dt className="font-mono text-[0.8125rem] tracking-[0.1em] text-muted-dark">한인 오너</dt>
              <dd className="font-serif text-[2.2rem] font-black text-sky">
                <CountUp to={1000} suffix="+" />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.8125rem] tracking-[0.1em] text-muted-dark">최대 점유율</dt>
              <dd className="font-serif text-[2.2rem] font-black text-sky">{org.shareLabel}</dd>
            </div>
          </dl>
        </Chapter>

        {/* 3 · together */}
        <Chapter index={3}>
          <Tag>함께</Tag>
          <h2 className="mt-5 text-[2rem] font-bold leading-[1.2] sm:text-[2.8rem]">같은 일을 하는 사람들이 모입니다.</h2>
          <p className="mt-5 text-steam/85">신년파티에는 120여 명, 골프대회에는 100여 명이 함께했습니다. 같은 일을 하는 사람끼리 만나 정보를 나누고, 서로의 가게 사정을 듣습니다.</p>
          <p className="mt-4 font-mono text-[0.85rem] tracking-[0.06em] text-sky">신년 모임 · 송년의 밤 · 골프대회 · 낚시대회 · 야유회</p>
        </Chapter>

        {/* 4 · advocacy */}
        <Chapter index={4}>
          <Tag tone="blue">대변</Tag>
          <h2 className="mt-5 text-[2rem] font-bold leading-[1.2] sm:text-[2.8rem]">규제 앞에서, 협회가 먼저 섭니다.</h2>
          <p className="mt-5 text-steam/85">
            보일러 인스펙션과 DOB 티켓, Perc 머신 규제, Right to Know 보고와 DEP CATS까지. 협회는 시정부와 직접 만나 회원 업소의 목소리를 전하고, 바뀐 규정을 한국어로 풀어 알립니다.
          </p>
          <ul className="mt-6 divide-y divide-line-dark border-y border-line-dark text-[0.95rem]">
            {[
              ["2026. 3. 19", "DOB와 보일러 인스펙션 Zoom 미팅"],
              ["2024. 4. 2", "시정부 관련부서 간담회 (SBS)"],
              ["2024. 2. 23", "뉴욕시장과의 원탁회의"],
              ["2023. 5. 24", "소상공인 지원법 기자회견"],
            ].map(([d, t]) => (
              <li key={t} className="flex gap-4 py-2.5">
                <span className="w-24 shrink-0 font-mono text-[0.82rem] text-muted-dark">{d}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Chapter>

        {/* 5 · 2027 */}
        <Chapter index={5}>
          <Tag>{dues.currentYear} 협회비</Tag>
          <h2 className="mt-5 text-[2rem] font-bold leading-[1.2] sm:text-[2.8rem]">함께하면 더 큰 힘이 됩니다.</h2>
          <p className="mt-5 text-steam/85">협회비는 회원 권익보호를 위한 협회 운영의 가장 기본이 되는 경비입니다. {dues.currentYear}년에도 함께 힘을 모아 주세요.</p>
          <dl className="mt-6 space-y-3 border-l-2 border-sky pl-5 text-[0.98rem]">
            <div>
              <dt className="font-mono text-[0.8125rem] tracking-[0.1em] text-muted-dark">ZELLE</dt>
              <dd>
                {dues.zelleTo} · {dues.payee}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.8125rem] tracking-[0.1em] text-muted-dark">CHECK</dt>
              <dd>
                {dues.payee}, {dues.checkAddress}
              </dd>
            </div>
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/membership" className="btn btn-primary">
              납부 방법 자세히 <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href={contact.phoneHref} className="btn btn-ghost">
              전화 문의
            </a>
          </div>
        </Chapter>
      </StoryScene>

      {/* ---------- help desk ---------- */}
      <section className="bg-paper-2" data-theme="light">
        <div className="shell grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker text-muted">Help desk · 도움받기</p>
            <h2 className="mt-3 text-[2rem] font-bold sm:text-[2.6rem]" data-reveal>
              이럴 때 협회를 찾으세요
            </h2>
            <p className="mt-5 max-w-[30rem] text-muted">티켓, 보일러, 보험, 직원 문제. 협회가 수십 년간 쌓은 경험과 한국어 자료를 상황별로 정리했습니다.</p>
            <Photo media="story/wetclean-2024" sizes="(max-width: 1024px) 100vw, 460px" ratio="3 / 2" caption="2024년 웻크린 세미나. Evergreen Cleaners 현장에서" className="mt-8 max-lg:hidden" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/help" className="btn btn-primary">
                상황별 도움받기 <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <a href={contact.phoneHref} className="btn btn-ghost">
                전화 {contact.phoneDisplay}
              </a>
            </div>
          </div>
          <ol className="border-t-2 border-ink lg:col-span-6 lg:col-start-7">
            {help.map((h, i) => (
              <li key={h.id} className="border-b border-line" data-reveal style={{ ["--d" as string]: `${i * 40}ms` }}>
                <Link href={`/help#${h.id}`} className="group flex items-center gap-4 py-4 sm:py-5">
                  <span className="w-6 shrink-0 font-mono text-[0.85rem] text-blue">{i + 1}</span>
                  <span className="flex-1 text-[1.08rem] font-semibold leading-snug sm:text-[1.15rem]">
                    <span className="link-u">{h.q}</span>
                  </span>
                  <span aria-hidden="true" className="text-[1.2rem] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <ArrowLink href="/resources">자료실에서 직접 찾아보기</ArrowLink>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- latest ---------- */}
      <section className="bg-paper" data-theme="light">
        <div className="shell py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker text-muted">Now at KCANY</p>
              <h2 className="mt-3 text-[2rem] font-bold sm:text-[2.8rem]" data-reveal>
                지금 협회는
              </h2>
            </div>
            <ArrowLink href="/news">협회소식 전체 보기</ArrowLink>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <article className="group lg:col-span-7">
              <Link href={`/news/${lead.slug}`} className="block">
                {lead.images[0] && <Photo image={lead.images[0]} alt={lead.title} sizes="(max-width: 1024px) 100vw, 680px" ratio="16 / 10" />}
                <p className="mt-6 font-mono text-[0.85rem] text-blue">{lead.eventDate && formatDate(lead.eventDate)}</p>
                <h3 className="mt-2 text-[1.6rem] font-bold sm:text-[2rem]">
                  <span className="link-u">{lead.title}</span>
                </h3>
                <p className="mt-3 max-w-[40rem] text-muted">{excerpt(lead, 130)}</p>
              </Link>
            </article>
            <ol className="divide-y divide-line self-start border-y border-line lg:col-span-5">
              {more.map((p, i) => (
                <li key={p.slug} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <Link href={`/news/${p.slug}`} className="group grid grid-cols-[5.5rem_1fr] gap-4 py-5">
                    {p.images[0] ? (
                      <div className="relative aspect-square overflow-hidden bg-paper-2">
                        <Image src={p.images[0].src} alt="" fill sizes="88px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    ) : (
                      <div className="aspect-square bg-paper-2" />
                    )}
                    <div>
                      <p className="font-mono text-[0.8rem] text-muted">{p.eventDate && formatDate(p.eventDate)}</p>
                      <h3 className="mt-1 font-sans text-[1.1rem] font-semibold leading-snug">
                        <span className="link-u">{p.title}</span>
                      </h3>
                    </div>
                  </Link>
                </li>
              ))}
              <li className="py-5">
                <p className="font-mono text-[0.8rem] tracking-[0.1em] text-muted">다음 모임</p>
                <p className="mt-1 font-semibold">{nextGathering.label}</p>
                <p className="text-[0.95rem] text-muted">{nextGathering.note}</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- insurance program ---------- */}
      <section className="bg-sky text-ink" data-theme="light">
        <div className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="kicker">Group insurance program</p>
            <h2 className="mt-3 text-[1.9rem] font-bold sm:text-[2.5rem]" data-reveal>
              {insuranceProgram.title}
            </h2>
            <p className="mt-4 max-w-[36rem] text-[1.1rem]">{insuranceProgram.lede}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1rem]">{insuranceProgram.action}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`${contact.emailHref}?subject=${encodeURIComponent("보험 공동가입 Policy 제출")}`} className="btn btn-ink">
                Policy 보내기
              </a>
              <Link href="/membership#insurance" className="btn btn-ghost btn-on-sky">
                자세히 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- people + partners ---------- */}
      <section className="bg-paper" data-theme="light">
        <div className="shell grid gap-14 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker mb-6 text-muted">President · 회장 인사</p>
            <div className="grid grid-cols-[7.5rem_1fr] items-end gap-5">
              <div className="press-print relative aspect-[4/5] overflow-hidden bg-paper-2" data-reveal="print">
                <Image src={img(president.photo!).src} alt={img(president.photo!).alt} fill sizes="120px" className="object-cover" />
              </div>
              <div>
                <p className="font-mono text-[0.8rem] tracking-[0.1em] text-muted">{president.role}</p>
                <p className="font-serif text-[1.6rem] font-bold">{president.name}</p>
                <p className="text-muted">{president.business}</p>
              </div>
            </div>
            <blockquote className="mt-8 border-l-2 border-blue pl-5 font-serif text-[1.25rem] leading-[1.7]">
              세탁 비지니스가 힘들고 어려움에 봉착했을 때 협회는 언제나 선봉장에 서서 회원들의 대변자가 되겠습니다.
            </blockquote>
            <ArrowLink href="/leadership" className="mt-6">
              제31대 임원 소개
            </ArrowLink>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="kicker text-muted">Partners · 상생</p>
            <h2 className="mt-3 text-[1.8rem] font-bold sm:text-[2.2rem]" data-reveal>
              세탁협회와 함께 비지니스를 키워가는 업체
            </h2>
            <ul className="mt-8 flex flex-wrap gap-x-2 gap-y-2">
              {partners.map((p) => (
                <li key={p.name}>
                  <Link href="/partners" className="chip text-[0.95rem]">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ArrowLink href="/partners" className="mt-8">
              협력업체 연락처 보기
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}
