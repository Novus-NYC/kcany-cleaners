# KCANY design notes

## Concept card
- **Idea:** the association's 48 years told through the materials of the trade: water, cloth, the press, the hanger.
- **Metaphor:** a dry-cleaning shop at closing time: steam in the air, a claim ticket on every garment.
- **Signature:** the home scroll story: the association's own photographs, each new print pressed in by a raw-WebGL steam press (pale blue press line, heat shimmer, steam).
- **Emotion:** steady, proud, trustworthy. Never flashy.
- **Colour:** the association's own blues from kcany.org, so the new site still looks like theirs: navy `#022862` on white, association blue `#09588a` for actions on light backgrounds, sky `#6ab2e0` for highlights and actions on navy, pale blue `#ebf1f9` for alternate sections. (An earlier navy, cream, coral and yellow scheme was dropped in review.)
- **Motion verb:** *press*. Things sweep flat from left to right and settle; nothing bounces or spins.
- **Screenshot:** the press line halfway across the frame, the 1980s scrapbook seminar giving way to today's members.

## Scroll scene behaviour
An earlier particle version (dots forming icons) was dropped: it read as a tech demo, not a 48-year trade association. Real photographs carry the trust. Scroll chooses the chapter; each change is one direct, time-based press (~1s) from the current print to the destination print. Fast flicks hold the current shape until the scroll settles, and a hysteresis band stops back-and-forth flips at chapter edges.

## Audience rule
Many members are older and Korean-speaking, and some are new to the web. Every pattern borrowed from award sites has to *help orientation* or *add calm polish*. Anything that hides content, hijacks scrolling, replaces the cursor or needs a gesture to discover is out.

## Patterns adopted from 2025–2026 award winners (Awwwards SOTD/SOTY, Readymag WOTY)
| Pattern seen on winners | How it appears here | Why it's safe for this audience |
| --- | --- | --- |
| Primary targets answer with movement, not a colour swap (fill floods, arrow travels) | Every button: a sky-blue band presses across from the left, the arrow nudges 4px | Same on hover, keyboard focus and touch press; reduced motion keeps the colour change |
| Index as navigation (numbered chapter lists) | Story chapter rail on desktop (click to jump), "3/6 · 뉴욕" progress bar on phones | Always shows where you are and how much is left |
| Kinetic headline type (split lines/words rising) | Page headlines rise word by word once on load | Real text in the DOM; plays once, under 1s; off for reduced motion |
| Continuous entry between pages | A sky-blue press line sweeps under the header on every navigation | Pure CSS, no exit delay, no click blocked |
| Footer as a final composition (big wordmark) | Full-width "뉴욕한인세탁협회" wordmark + 맨 위로 link | Decorative copy is aria-hidden; real links stay plain |
| Counters for real numbers | "1,000+" counts up when it enters view | True value is server-rendered; only animates if off screen at load |
| Something keeps moving at rest | Fine film grain on the print; prints drift closer as you scroll | Paused off screen / hidden tab; still photos under reduced motion |

## Deliberately not adopted
Custom cursors, preloaders/counters, smooth-scroll libraries (Lenis), horizontal scroll galleries, magnetic buttons, hover-only content, marquee text. Each either delays content or breaks the browser habits our readers rely on.

## Accessibility additions
- **글자 크기** control (보통 / 크게 / 아주 크게) in the header and mobile menu, remembered per device and applied before paint. At enlarged sizes the header switches to the large menu button.
- Rail links move keyboard focus to the chapter they open.

## Beyond a redesign: what the site now does that kcany.org couldn't
Measured on the old homepage: LCP 4.9s (blank slider), 186 requests, 63 scripts, 103 stylesheets.
- **도움받기 (help desk):** eight member problems (tickets, boiler inspection, insurer drop, labor law, licenses, RTK/CATS, card fees, security gates), each linked to the association's own guides, reports, partners and a call button. Linked guides open themselves on the resources page.
- **Resource library:** topic chips plus search; every guide and news post can be printed on its own (print stylesheet) or have its link copied for KakaoTalk.
- **English page** (`/en`, `lang="en"`) for city agencies, elected officials, press and vendors.
- **Join in three steps** on the membership page.
- **Sharing and search:** a designed link preview image (KakaoTalk, social) and schema.org Organization data.
- **Not carried over:** the old WordPress member login/register. Nothing public depended on it; if the board wants members-only documents, that needs a real auth backend.
