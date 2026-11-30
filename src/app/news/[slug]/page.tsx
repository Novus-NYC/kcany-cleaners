import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import DocActions from "@/components/DocActions"
import SplitWords from "@/components/SplitWords"
import { ArrowLink, Photo, Tag } from "@/components/ui"
import { excerpt, formatDate, getNews, news } from "@/data/content"
import { contact } from "@/data/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = getNews(slug)
  if (!p) return {}
  return {
    title: p.title,
    description: excerpt(p, 150),
    alternates: { canonical: `/news/${slug}` },
    openGraph: p.images[0] ? { images: [{ url: p.images[0].src, width: p.images[0].w, height: p.images[0].h }] } : undefined,
  }
}

export default async function NewsPost({ params }: Props) {
  const { slug } = await params
  const p = getNews(slug)
  if (!p) notFound()
  const i = news.findIndex((n) => n.slug === slug)
  const newer = news[i - 1]
  const older = news[i + 1]
  const [hero, ...rest] = p.images

  return (
    <article>
      <header className="bg-ink pt-nav text-steam" data-theme="dark">
        <div className="shell pb-12 pt-10 sm:pb-16 sm:pt-14">
          <nav aria-label="현재 위치" className="font-mono text-[0.8rem] tracking-[0.1em] text-muted-dark">
            <Link href="/" className="link-u">
              HOME
            </Link>{" "}
            /{" "}
            <Link href="/news" className="link-u">
              협회소식
            </Link>
          </nav>
          <div className="mt-8 max-w-[52rem]">
            <Tag>{p.eventDate ? formatDate(p.eventDate) : formatDate(p.published)}</Tag>
            <h1 className="mt-5 text-[2.2rem] font-black leading-[1.2] sm:text-[3.2rem]">
              <SplitWords text={p.title} />
            </h1>
            {(p.meta.when || p.meta.where) && (
              <dl className="mt-8 grid gap-4 border-t border-line-dark pt-6 sm:grid-cols-2">
                {p.meta.when && (
                  <div>
                    <dt className="font-mono text-[0.8125rem] tracking-[0.12em] text-muted-dark">일시</dt>
                    <dd className="mt-1">{p.meta.when}</dd>
                  </div>
                )}
                {p.meta.where && (
                  <div>
                    <dt className="font-mono text-[0.8125rem] tracking-[0.12em] text-muted-dark">장소</dt>
                    <dd className="mt-1">{p.meta.where}</dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>
      </header>

      <div className="bg-paper" data-theme="light">
        <div className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {hero && <Photo image={hero} alt={`${p.title} 현장 사진`} sizes="(max-width: 1024px) 100vw, 720px" priority reveal="none" />}
            <div className="prose-ko mt-10 max-w-[40rem] text-[1.1rem] leading-[1.9]">
              {p.body.map((para, k) => (
                <p key={k}>{para}</p>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            {rest.length > 0 && (
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                {rest.map((im, k) => (
                  <Photo key={im.src} image={im} alt={`${p.title} 현장 사진 ${k + 2}`} sizes="(max-width: 1024px) 50vw, 360px" />
                ))}
              </div>
            )}
            <DocActions className="mt-8" />
            <div className="mt-10 border-t border-ink pt-6">
              <p className="font-semibold">이 소식에 대해 궁금한 점이 있으신가요?</p>
              <p className="mt-2 text-muted">
                협회 대표전화{" "}
                <a href={contact.phoneHref} className="link-u text-ink">
                  {contact.phoneDisplay}
                </a>
              </p>
            </div>
          </aside>
        </div>
        <nav aria-label="다른 소식" className="shell grid gap-6 border-t border-line pb-20 pt-10 sm:grid-cols-2">
          {older ? (
            <Link href={`/news/${older.slug}`} className="group">
              <span className="font-mono text-[0.8rem] text-muted">← 이전 소식</span>
              <span className="mt-1 block font-serif text-[1.2rem] font-bold">
                <span className="link-u">{older.title}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link href={`/news/${newer.slug}`} className="group sm:text-right">
              <span className="font-mono text-[0.8rem] text-muted">다음 소식 →</span>
              <span className="mt-1 block font-serif text-[1.2rem] font-bold">
                <span className="link-u">{newer.title}</span>
              </span>
            </Link>
          )}
          <ArrowLink href="/news" className="sm:col-span-2">
            협회소식 목록
          </ArrowLink>
        </nav>
      </div>
    </article>
  )
}
