import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { img as getImg, type Img } from "@/data/content"
import SplitWords from "./SplitWords"

export function Tag({ children, tone = "canary", className = "" }: { children: ReactNode; tone?: "canary" | "coral" | "ghost"; className?: string }) {
  const t = tone === "coral" ? "tag--coral" : tone === "ghost" ? "tag--ghost" : ""
  return <span className={`tag ${t} ${className}`}>{children}</span>
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 font-semibold ${className}`}>
      <span className="link-u">{children}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  )
}

/** A photograph with a claim-ticket caption. `media` is a key from generated/media.json. */
export function Photo({
  media,
  image,
  alt,
  caption,
  sizes,
  className = "",
  ratio,
  priority,
  reveal = "mask",
  objectPosition,
}: {
  media?: string
  image?: Img
  alt?: string
  caption?: ReactNode
  sizes: string
  className?: string
  ratio?: string
  priority?: boolean
  reveal?: "mask" | "fade" | "none"
  objectPosition?: string
}) {
  const m = media ? getImg(media) : image!
  const a = alt ?? (m as Img & { alt?: string }).alt ?? ""
  return (
    <figure className={className}>
      <div
        className="relative overflow-hidden bg-ink-2"
        style={{ aspectRatio: ratio ?? `${m.w} / ${m.h}` }}
        data-reveal={reveal === "none" ? undefined : reveal}
      >
        <Image
          src={m.src}
          alt={a}
          fill
          sizes={sizes}
          priority={priority}
          quality={72}
          className="object-cover"
          style={objectPosition ? { objectPosition } : undefined}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 flex items-start gap-3 text-[0.875rem] leading-snug opacity-80">
          <span aria-hidden="true" className="mt-[0.45em] h-[2px] w-5 shrink-0 bg-current" />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  )
}

/** Page opening band shared by inner pages, with a slot for each page's own art. */
export function PageIntro({
  kicker,
  title,
  lede,
  aside,
  crumb,
}: {
  kicker: string
  /** plain text; "\n" starts a new line */
  title: string
  lede?: ReactNode
  aside?: ReactNode
  crumb?: string
}) {
  return (
    <section className="relative bg-ink pt-nav text-steam" data-theme="dark">
      <div className="shell grid gap-10 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:items-end">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          <nav aria-label="현재 위치" className="mb-6 font-mono text-[0.8rem] tracking-[0.1em] text-muted-dark">
            <Link href="/" className="link-u">
              HOME
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{crumb ?? kicker}</span>
          </nav>
          <Tag>{kicker}</Tag>
          <h1 className="mt-6 text-[2.35rem] font-black leading-[1.15] sm:text-[3.4rem] lg:text-[4rem]">
            <SplitWords text={title} />
          </h1>
          {lede && (
            <p className="mt-6 max-w-[38rem] text-[1.1rem] leading-[1.8] text-steam/80 sm:text-[1.2rem]" data-reveal style={{ ["--d" as string]: "120ms" }}>
              {lede}
            </p>
          )}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  )
}

/** Closing call to action used at the end of inner pages. */
export function NextSteps({ title, body, links }: { title: string; body?: string; links: { href: string; label: string; primary?: boolean }[] }) {
  return (
    <section className="bg-paper-2" data-theme="light">
      <div className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 className="text-[1.9rem] font-bold sm:text-[2.4rem]" data-reveal>
            {title}
          </h2>
          {body && <p className="mt-4 max-w-[36rem] text-muted">{body}</p>}
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.href} href={l.href} className={`btn ${l.primary ? "btn-primary" : "btn-ghost"}`}>
                {l.label} {l.primary && <span className="arrow" aria-hidden="true">→</span>}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className={`btn ${l.primary ? "btn-primary" : "btn-ghost"}`}>
                {l.label}
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export function Portrait({ src, alt, name, size = 96 }: { src?: string; alt: string; name: string; size?: number }) {
  if (src) {
    const m = getImg(src)
    return <Image src={m.src} alt={alt} width={size} height={size} sizes={`${size}px`} className="aspect-square h-auto w-full object-cover grayscale-[0.15]" />
  }
  return (
    <div className="flex aspect-square w-full items-center justify-center bg-ink-2 text-steam" role="img" aria-label={`${name} (사진 준비 중)`}>
      <span className="font-serif text-[2rem] font-bold opacity-80">{name.slice(0, 1)}</span>
    </div>
  )
}
