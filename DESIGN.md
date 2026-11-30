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
| Continuous entry between pages | Every page comes off the press: a navy plate with a sky leading edge slides away to the right (0.75s) | Pure CSS, no exit delay, `pointer-events: none`, off under reduced motion |
| Footer as a final composition (big wordmark) | Full-width "뉴욕한인세탁협회" wordmark + 맨 위로 link | Decorative copy is aria-hidden; real links stay plain |
| Counters for real numbers | "1,000+" counts up when it enters view | True value is server-rendered; only animates if off screen at load |
| Something keeps moving at rest | The press stays warm: a faint haze lifts off the lower edge of the print and the print breathes (about 0.5% zoom), plus fine grain; prints drift closer as you scroll | Paused off screen / hidden tab; still photos under reduced motion. A noise veil in the shader, not particles |

## Deliberately not adopted
Custom cursors, preloaders/counters, smooth-scroll libraries (Lenis), horizontal scroll galleries, magnetic buttons, hover-only content, marquee text. Each either delays content or breaks the browser habits our readers rely on.

## Accessibility additions
- **KO / EN switch** in the header (desktop) and the mobile menu. English is a single page (`/en`); KO returns to the Korean page the visitor left from. The current language is a filled sky tag. (The earlier 글자 크기 buttons were removed at the client's request; browser zoom covers larger type, and every size is in rem so it scales cleanly.)
- Rail links move keyboard focus to the chapter they open.

## Beyond a redesign: what the site now does that kcany.org couldn't
Measured on the old homepage: LCP 4.9s (blank slider), 186 requests, 63 scripts, 103 stylesheets.
- **도움받기 (help desk):** eight member problems (tickets, boiler inspection, insurer drop, labor law, licenses, RTK/CATS, card fees, security gates), each linked to the association's own guides, reports, partners and a call button. Linked guides open themselves on the resources page.
- **Resource library:** topic chips plus search; every guide and news post can be printed on its own (print stylesheet) or have its link copied for KakaoTalk.
- **English page** (`/en`, `lang="en"`) for city agencies, elected officials, press and vendors.
- **Join in three steps** on the membership page.
- **Sharing and search:** a designed link preview image (KakaoTalk, social) and schema.org Organization data.
- **Not carried over:** the old WordPress member login/register. Nothing public depended on it; if the board wants members-only documents, that needs a real auth backend.

## Award pass (Nov 2026, `/awwwards`, no particles)
Baseline outside critic: 6.8 (Design 7, Usability 6, Creativity 7, Content 8). Changes made from its findings:
- **Photos arrive like prints off the press.** `Photo` no longer clips with JS (which held mobile LCP at 5 to 6 s). A navy plate slides off the already-painted image and the print settles from 1.06. Above-the-fold prints run it in CSS on load (`.press-now`), others on view (`data-reveal="print"`).
- **No layout shift from fonts.** The display serif (Noto Serif KR) keeps `swap` because it is the identity; page headlines are broken by hand into lines of about 10 syllables or fewer, which never wrap on phones (`SplitWords lock`), so the fallback and the real serif break identically (history CLS was 0.22, now 0). Body text uses `display: optional`. Intro copy animates in CSS, not behind hydration.
- **Inner pages open differently,** using material each page already has: leadership hangs the 31st board photo over the edge of the navy band, news opens on the latest story, events on the next gathering as a claim ticket that presses flat on hover, gallery on a contact strip of three prints.
- **The claim ticket carries every opening, not just the 404:** the story print's year rides a notched sky tag; help's phone number is a hang tag with a punched hole and tear line that straightens on hover; about and news pin a claim tag to the hero print; history's 1970s print is held in the scrapbook by two strips of tape.
- **Page transition:** a sky plate with the claim-tag notch on its leading edge, carrying the seal, slides off to the right (0.7s). It plays only on in-site navigation (`html.navigated`), never on the first load.
- **404 is a claim ticket** (`No. 404`, status "찾을 수 없음") hanging from its punched hole with a slow sway.
- **Inner openings, round two:** leadership's board photo now runs edge to edge; news opens on the latest story as a hang tag; about's print is taped into the scrapbook with its claim tag. Board members without a portrait are listed as text rows under the photo grid instead of placeholder tiles.
- **404** sits on the pale canvas so the footer closes the page as its own band.
- **Nav:** the 가 text-size buttons were removed (client call, Nov 2026); the right side of the bar is now just the KO / EN switch and the primary CTA.
- **Hover:** linked cards press their title underline in and settle the photo; the current nav item's line presses heavier; arrows nudge.
- **Mobile story is composed for the phone, not squished:** below 1024 px there is no sticky print and no WebGL. Each chapter carries its own print (year on its claim tag), which comes off the press with the CSS plate as it enters, followed by its card; nothing ever covers a photo and there is no dead scroll. The "3/6 · 뉴욕" bar under the header keeps orientation. Desktop keeps the WebGL steam press.
- **Gallery** shows the first row per event (4 photos, 6 for the archive), thumbnails capped at 300 px (600 px at 2x), with a button for the rest; the viewer still steps through all of them.
- **No particles anywhere** (the brief for this pass). The idle state is a shader haze and a breath of zoom on the real photographs.
- Two minimum-wage notices (2024, 2026) legitimately repeat the same instructions; the repetition is the archive, not template copy.
- **Removed one accessory:** the endlessly pulsing scroll-hint line in the hero is now a still sky rule. The idle state belongs to the print, not to UI chrome.
- **QA note:** Playwright's headless shell (software GL) mis-composites the WebGL canvas while the sticky stage scrolls out, showing a black block at the end of the home story. The canvas buffer reads back complete, and full Chromium renders the frame correctly; it is a capture artifact, not a site bug.

Final outside-critic scores by pass: 6.8 → 7.4 → 7.2 → 7.25 (different fresh critic each time). Developer areas all reached 8 except WPO (gallery estimate) and Animations (7.5).
