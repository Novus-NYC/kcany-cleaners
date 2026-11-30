import type { Metadata } from "next"
import Image from "next/image"
import { NextSteps, PageIntro, Photo } from "@/components/ui"
import { gallery, img } from "@/data/content"
import { presidents, timeline } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/history" },
  title: "연혁",
  description: "1978년 발기총회부터 오늘까지. 뉴욕한인세탁협회의 연혁과 역대 회장, 협회 스크랩북에 남은 옛 기록을 소개합니다.",
}

export default function HistoryPage() {
  const archive = gallery.find((g) => g.album.startsWith("옛날"))
  const clippings = archive?.images.slice(0, 12) ?? []

  return (
    <>
      <PageIntro
        kicker="History · 연혁"
        crumb="연혁"
        title={"1978년부터,\n자긍심을 지켜온 기록"}
        lede="뉴욕한인세탁협회는 뉴욕에서 자타가 공인하는 한인의 대표 비지니스로 꾸준히 성장해 왔습니다. 코로나19와 경기 침체 속에서도 전문 비지니스로서의 자부심을 지키고 있습니다."
        aside={<Photo media="story/archive-officers" className="max-w-[320px] lg:ml-auto lg:mr-8" sizes="320px" ratio="4 / 5" caption="협회 스크랩북에 남은 초창기 임원 사진" priority objectPosition="50% 35%" mount="tape" />}
      />

      {/* timeline */}
      <section className="bg-paper" data-theme="light">
        <div className="shell py-20 sm:py-28">
          {timeline.map((y) => (
            <div key={y.year} className="grid gap-6 border-t border-ink py-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-3">
                <h2 className="font-serif text-[3.2rem] font-black leading-none sm:text-[4.2rem] lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]" data-reveal="fade">
                  {y.year}
                </h2>
              </div>
              <ol className="space-y-8 lg:col-span-9">
                {y.entries.map((e) => (
                  <li key={e.date + e.title} className={`grid gap-4 ${e.image ? "md:grid-cols-[1fr_15rem]" : ""}`} data-reveal>
                    <div className="grid grid-cols-[4.5rem_1fr] gap-4">
                      <span className="pt-1 font-mono text-[0.85rem] text-blue">{e.date}</span>
                      <div>
                        <h3 className="font-sans text-[1.2rem] font-semibold leading-snug">{e.title}</h3>
                        {e.body && <p className="mt-1.5 text-muted">{e.body}</p>}
                      </div>
                    </div>
                    {e.image && (
                      <div className="relative ml-[5.5rem] aspect-[3/2] overflow-hidden bg-paper-2 md:ml-0">
                        <Image src={img(e.image).src} alt={img(e.image).alt} width={320} height={213} className="h-full w-full object-cover" />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* archive wall */}
      {clippings.length > 0 && (
        <section className="bg-ink text-steam" data-theme="dark">
          <div className="shell py-20 sm:py-28">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="kicker text-muted-dark">From the scrapbook</p>
                <h2 className="mt-3 text-[2rem] font-bold sm:text-[2.6rem]" data-reveal>
                  옛날 사진 모음
                </h2>
              </div>
              <p className="text-steam/75 lg:col-span-6 lg:col-start-7">
                협회의 오래된 스크랩북에는 &ldquo;뉴욕한인 드라이크리너 협회&rdquo; 시절의 신문 기사와 행사 사진이 고스란히 남아 있습니다. 앨범을 넘기듯 몇 장을 옮겨 왔습니다.
              </p>
            </div>
            <ul className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4">
              {clippings.map((c, i) => (
                <li key={c.src} className="mb-4 break-inside-avoid" data-reveal style={{ ["--d" as string]: `${(i % 4) * 70}ms` }}>
                  <div className="relative overflow-hidden bg-ink-2" style={{ aspectRatio: `${c.w} / ${c.h}` }}>
                    <Image src={c.src} alt="협회 스크랩북에 보관된 옛 신문 기사와 사진" width={300} height={Math.round((300 * c.h) / c.w)} className="h-full w-full object-cover sepia-[0.15]" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* presidents ledger */}
      <section className="bg-paper-2" data-theme="light" id="presidents">
        <div className="shell grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker text-muted">Past presidents</p>
            <h2 className="mt-3 text-[2rem] font-bold sm:text-[2.6rem]" data-reveal>
              역대 협회장
            </h2>
            <p className="mt-4 text-muted">제1대 이용범 회장부터 제30·31대 김순규 회장까지.</p>
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {presidents.map((p) => (
              <li key={p.years + p.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <span className="font-mono text-[0.85rem] text-muted">{p.years}</span>
                <span className="flex-1 text-right">
                  <span className="mr-3 text-[0.9rem] text-muted">{p.terms}</span>
                  <span className="font-serif text-[1.15rem] font-bold">{p.name}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NextSteps
        title="다음 장은 회원 여러분과 함께 씁니다."
        links={[
          { href: "/membership", label: "회원 가입 · 협회비", primary: true },
          { href: "/gallery", label: "갤러리 보기" },
        ]}
      />
    </>
  )
}
