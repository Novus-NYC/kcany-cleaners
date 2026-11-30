# 뉴욕한인세탁협회 · The Korean Cleaners Association of New York

Official website for KCANY (founded 1978), the trade association for Korean-owned dry cleaners in the New York City area. Korean-first, built on the Novus template.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3
- Fonts self-hosted through `next/font`: Noto Serif KR, IBM Plex Sans KR, IBM Plex Mono
- Home scroll story: raw WebGL (no 3D library), `src/components/story/`

## Where things live

| What | File |
| --- | --- |
| Every business fact (contact, dues, board, presidents, partners, events, timeline) | `src/data/site.ts` |
| Long-form archive (news posts, resources, galleries) and typo fixes | `src/data/content.ts` + `src/data/generated/*.json` |
| Self-hosted media | `public/images/`, `public/brand/`, `public/scene/` |
| Scroll scene renderer / React wrapper | `src/components/story/pressScene.ts`, `StoryScene.tsx` |
| Slides (photo, year, caption, archive tone) | top of `src/app/page.tsx` |
| 도움받기 help desk entries and the English summary | `help` and `english` in `src/data/site.ts` |
| Resource topic chips | `topics` in `src/data/content.ts` |

## Scroll story

Six chapters, one framed photograph from the association's own archive per chapter (2025 신년파티 → scrapbook seminar → 2023 press conference → 2021 golf → 2024 city meeting → 2026 new board). On each chapter change a raw-WebGL "steam press" sweeps the next print in from the left: a warm press line, heat shimmer ahead of it, a little steam behind. Prints drift slowly with scroll; the archive photo is duotoned; a year/caption tag follows the photo. Scroll picks the chapter, every change is one ~1s press straight to the destination, and fast flicks wait for the scroll to settle. The first print is real HTML (`next/image`, priority) for a fast first paint. Reduced motion, no JS, no WebGL, or a screen under 1024 px: each chapter shows its own photograph inline (on phones each one arrives with a CSS press reveal).

Dev-only QA flags (ignored in production): `/?reduced-motion`, `/?no-webgl`. In the console, `__kcanyScene.stats()` reports frame times.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```
