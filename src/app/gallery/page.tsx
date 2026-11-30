import type { Metadata } from "next"
import GalleryGrid from "@/components/GalleryGrid"
import { NextSteps, PageIntro, Photo } from "@/components/ui"
import { gallery } from "@/data/content"

export const metadata: Metadata = {
  alternates: { canonical: "/gallery" },
  title: "갤러리",
  description: "협회 스크랩북의 옛날 사진부터 골프대회, 세미나, 송년의 밤, 2025년 신년모임까지. 뉴욕한인세탁협회 회원들이 함께한 행사 사진 모음입니다.",
}

export default function GalleryPage() {
  const groups = gallery.reduce<{ album: string; items: typeof gallery }[]>((acc, g) => {
    const last = acc[acc.length - 1]
    if (last && last.album === g.album) last.items.push(g)
    else acc.push({ album: g.album, items: [g] })
    return acc
  }, [])
  // newest years first, the archive last
  const ordered = [...groups.filter((g) => !g.album.startsWith("옛날")).reverse(), ...groups.filter((g) => g.album.startsWith("옛날"))]

  return (
    <>
      <PageIntro
        kicker="Gallery · 갤러리"
        crumb="갤러리"
        title="함께한 얼굴들"
        lede="세미나와 모임, 골프대회와 송년의 밤, 그리고 스크랩북에 남은 옛 사진까지. 사진을 누르면 크게 볼 수 있습니다."
        print={
          <div className="contact-strip">
            <Photo media="story/party-2025-dance" sizes="(max-width: 640px) 100vw, 520px" ratio="13 / 10" priority />
            <Photo media="story/archive-picnic" sizes="(max-width: 640px) 50vw, 380px" ratio="1 / 1" priority />
            <Photo media="story/fishing-2018" sizes="(max-width: 640px) 50vw, 380px" ratio="1 / 1" priority />
          </div>
        }
      />
      <section className="bg-paper" data-theme="light">
        <div className="shell py-14 sm:py-20">
          <nav aria-label="앨범 이동" className="flex flex-wrap gap-2">
            {ordered.map((g, i) => (
              <a key={g.album} href={`#album-${i}`} className="chip text-[0.9rem]">
                {g.album}
              </a>
            ))}
          </nav>
          {ordered.map((g, i) => (
            <section key={g.album} id={`album-${i}`} className="mt-16">
              <h2 className="border-b border-ink pb-3 font-serif text-[2.2rem] font-black">{g.album}</h2>
              {g.items.map((it) => (
                <div key={it.title} className="mt-8">
                  <h3 className="font-sans text-[1.1rem] font-semibold">
                    {it.title} <span className="font-mono text-[0.8rem] font-normal text-muted">{it.images.length}장</span>
                  </h3>
                  <GalleryGrid title={it.title} images={it.images} archive={g.album.startsWith("옛날")} />
                </div>
              ))}
            </section>
          ))}
        </div>
      </section>
      <NextSteps title="행사에 직접 함께하세요." links={[{ href: "/events", label: "행사 일정", primary: true }, { href: "/membership", label: "회원 가입" }]} />
    </>
  )
}
