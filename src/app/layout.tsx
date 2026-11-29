import "./globals.css"
import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, IBM_Plex_Sans_KR, Noto_Serif_KR } from "next/font/google"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import RevealObserver from "@/components/RevealObserver"
import { org } from "@/data/site"
import { SIZE_SCRIPT } from "@/lib/textSize"

const serif = Noto_Serif_KR({
  weight: ["500", "700", "900"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-serif",
})
const sans = IBM_Plex_Sans_KR({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-sans",
})
const mono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(org.url),
  title: {
    default: `${org.nameKo} | ${org.nameEn}`,
    template: `%s | ${org.nameKo}`,
  },
  description:
    "1978년에 창립된 뉴욕한인세탁협회는 뉴욕 일원 한인 세탁업소의 권익을 대변하고, 교육과 정보, 친목과 공동구매로 회원 업소의 비지니스를 돕습니다.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: `${org.nameKo} · ${org.nameEn}`,
    images: [{ url: "/images/story/newyear-2025.jpg", width: 1800, height: 1350, alt: "2025년 세탁인 신년파티에 참석한 회원들" }],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: "#0f1b2d",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" + SIZE_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-canary focus:px-4 focus:py-2 focus:text-ink">
          본문 바로가기
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  )
}
