import "./globals.css"
import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, IBM_Plex_Sans_KR, Noto_Serif_KR } from "next/font/google"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import RevealObserver from "@/components/RevealObserver"
import { contact, org } from "@/data/site"

const serif = Noto_Serif_KR({
  weight: ["700", "900"],
  subsets: ["latin"],
  preload: false,
  // swap: the display serif is the identity, so it always arrives (headline line breaks are fixed, see .split-line)
  display: "swap",
  variable: "--font-serif",
})
const sans = IBM_Plex_Sans_KR({
  weight: ["400", "600"],
  subsets: ["latin"],
  preload: false,
  // optional: on a slow first visit body text stays in the system font rather than re-wrapping (CLS)
  display: "optional",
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
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: "#022862",
  width: "device-width",
  initialScale: 1,
}

/** Organization data for search engines (name, address, phone, founding date). */
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: org.nameKo,
  alternateName: [org.nameEn, org.short],
  url: org.url,
  logo: `${org.url}/icon.png`,
  foundingDate: "1978-04-15",
  email: contact.email,
  telephone: "+1-929-502-8322",
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address.street,
    addressLocality: contact.address.city,
    addressRegion: contact.address.state,
    postalCode: contact.address.zip,
    addressCountry: "US",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-sky focus:px-4 focus:py-2 focus:text-ink">
          본문 바로가기 <span lang="en">(Skip to content)</span>
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  )
}
