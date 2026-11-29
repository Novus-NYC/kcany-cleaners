/**
 * Every business fact for the Korean Cleaners Association of New York (KCANY)
 * lives in this file, so a correction is a one-line edit.
 *
 * Source: scraped kcany.org (homepage, 협회소개, 연혁, 임원, 협회행사, posts,
 * posters). No client intake notes were provided with this build.
 * Items marked `CONFIRM` are ambiguous in the source and listed in the report.
 */

export const org = {
  nameKo: "뉴욕한인세탁협회",
  nameEn: "The Korean Cleaners Association of New York",
  short: "KCANY",
  /** 1978. 4. 15 뉴욕 Dry Cleaners 협의회 발기총회 (연혁) */
  founded: { year: 1978, month: 4, day: 15, label: "1978. 4. 15" },
  foundedNote: "뉴욕 Dry Cleaners 협의회 발기총회",
  /** 연혁 page: "현재까지 1000여개가 넘는 한인 오너들이 뉴욕시 일원에서 비지니스" */
  ownersLabel: "1,000여",
  /** 협회소개 page: "뉴욕시 전체 점유율을 8~90%까지". The meta description says "90%이상". CONFIRM */
  shareLabel: "80~90%",
  slogan: "뉴욕한인세탁협회는 언제나 여러분과 함께 합니다.",
  url: "https://www.kcany.org",
} as const

export const contact = {
  phoneDisplay: "929-502-8322",
  phoneHref: "tel:+19295028322",
  email: "kcany.org@gmail.com",
  emailHref: "mailto:kcany.org@gmail.com",
  address: { street: "1332 Nostrand Ave.", city: "Brooklyn", state: "NY", zip: "11226" },
  addressLine: "1332 Nostrand Ave., Brooklyn, NY 11226",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=1332+Nostrand+Ave+Brooklyn+NY+11226",
  /** Posters list 카톡 ID "KCANY"; the 2026 new-year poster reads "KCAW". CONFIRM */
  kakaoId: "KCANY",
  /** 협회 대표전화 개통 2020. 8. 23 (연혁) */
  phoneSince: "2020. 8. 23",
} as const

/** 협회비 납부 (2025 membership poster, 2026 / 2027 dues posters) */
export const dues = {
  currentYear: 2027,
  headline: "2027년 협회비 납부 안내",
  payee: "KCANY Foundation Inc.",
  checkAddress: "1332 Nostrand Avenue, Brooklyn, NY 11226",
  zelleTo: "929-502-8322",
  /** Dues amount is not stated anywhere in the source. CONFIRM */
  amount: null as string | null,
  uses: [
    { title: "회원 권익보호 및 업계 지원", body: "업계 관련 법률 자문과 규제 변화에 대한 정보를 제공합니다." },
    { title: "각종 세미나 및 정보 제공", body: "최신 기술, 경영 전략, 사업 운영을 위한 세미나를 엽니다." },
    { title: "회원 소통 및 네트워크 강화", body: "회원 간 정보 교류와 협력을 위한 행사와 모임을 마련합니다." },
    { title: "공동 구매와 협회 운영", body: "세탁 자재와 장비 공동 구매로 비용 절감 혜택을 찾습니다." },
  ],
  promise: "회원 여러분의 소중한 협회비는 투명하고 적재적소에 사용됩니다.",
} as const

/** 가게보험·종업원 상해보험 공동가입 (homepage + notice 2025. 9. 9) */
export const insuranceProgram = {
  title: "가게보험 · 종업원 상해보험 공동가입",
  lede: "보험사의 횡포를 막고, 보일러 인스펙션을 원활하게, 그리고 환급까지.",
  body: [
    "최근 보험사에서 퇴출되는 업소들이 늘고 있습니다. 퇴출되면 보일러 인스펙션과 연계된 새 보험사를 찾기 어려워 업소의 어려움이 커집니다.",
    "협회는 보험사와 협력하여 세탁 보험 프로그램을 자체적으로 만들고 있습니다. 종업원 상해보험은 Dividend Program을 통해 보험료 환급을 받을 수 있는 조건으로 추진하며, 일정 수 이상의 회원 참여가 전제 조건입니다.",
  ],
  action: "보험 Policy 사본을 협회 이메일로 보내주세요.",
} as const

export type NavItem = { href: string; label: string; en: string }

export const nav: NavItem[] = [
  { href: "/about", label: "협회소개", en: "About" },
  { href: "/help", label: "도움받기", en: "Help" },
  { href: "/history", label: "연혁", en: "History" },
  { href: "/leadership", label: "임원", en: "Leadership" },
  { href: "/news", label: "협회소식", en: "News" },
  { href: "/events", label: "행사", en: "Events" },
  { href: "/resources", label: "자료실", en: "Resources" },
  { href: "/gallery", label: "갤러리", en: "Gallery" },
  { href: "/partners", label: "협력업체", en: "Partners" },
  { href: "/contact", label: "문의", en: "Contact" },
]

export const primaryCta = { href: "/membership", label: "회원 가입 · 협회비", en: "Join" }

/** 세탁협회가 하는 일 + 협회소개 */
export const pillars = [
  {
    key: "advocacy",
    title: "대변",
    en: "Advocacy",
    lede: "정부의 불합리한 규제와 차별에 함께 맞섭니다.",
    body: "DOB, DEP, FDNY, SBS 등 시정부 기관과 직접 만나 회원 업소의 어려움을 전달합니다. 보일러 인스펙션, 티켓, 한국어 시험 지원 같은 현안을 끝까지 제기합니다.",
  },
  {
    key: "education",
    title: "교육",
    en: "Education",
    lede: "알아야 지킬 수 있습니다.",
    body: "매년 2월 Right to Know 보고 세미나를 열고, DEP CATS, DOB NOW 로그인, 노동법, 웻크린, 은퇴 준비까지 실무 중심의 교육을 이어갑니다. 장비 운영, 셀프 수리, 서류 작성 같은 직능 교육도 준비합니다.",
  },
  {
    key: "community",
    title: "친목",
    en: "Community",
    lede: "함께하면 됩니다.",
    body: "신년 모임, 송년의 밤, 골프대회, 낚시대회, 야유회. 매년 이어지는 행사는 모두 회원을 위한 자리이고, 새로운 인연이 시작되는 곳입니다.",
  },
  {
    key: "benefits",
    title: "상생",
    en: "Shared benefit",
    lede: "개개인의 힘이 모이면 놀라운 성과가 됩니다.",
    body: "가게보험과 종업원 상해보험 공동가입, 케미칼과 비누 공동구매, Cash Discount Program, MWBE 인증 안내까지. 모일수록 회원 업소에 돌아가는 혜택이 커집니다.",
  },
] as const

/** Homepage "함께하면" trio, verbatim from kcany.org */
export const together = [
  {
    title: "함께하면 쉽습니다.",
    body: "정부의 불합리한 규제나 차별적인 대응에 우리는 언제나 함께했고 힘을 모았습니다. 해결이 어려운 일들도 혼자의 힘으로 해결하기보다 함께 힘을 모으면 쉽게 할 수 있습니다.",
  },
  {
    title: "함께하면 됩니다.",
    body: "비지니스와 관련된 많은 부분에서 우리가 힘을 모아서 진행해야 하는 일이 있습니다. 여러분 개개인의 힘은 비록 약하지만, 그 힘이 협회와 함께 모이면 놀랄만한 성과를 낼 수 있습니다.",
  },
  {
    title: "상생의 길을 찾습니다.",
    body: "세탁 비지니스를 하시는 모든 분들이 협회와 함께 우리 스스로의 권익을 위해 힘을 모으면 그 결과는 반드시 우리 자신들에게 돌아오게 됩니다. 최선을 다해 상생의 길로 함께 달려갑니다.",
  },
] as const

export type BoardMember = {
  name: string
  role: string
  business: string
  photo?: string
  lead?: boolean
}

/** 제31대 임원 (임원 page). Duplicate 손명식 entry and two blank slots in the source were removed. */
export const boardTerm = "제31대"
export const board: BoardMember[] = [
  { name: "김순규", role: "제30·31대 회장", business: "Nostrand Cleaners", photo: "people/soonkyukim", lead: true },
  { name: "박승순", role: "수석부회장", business: "Erica Cleaners", photo: "people/parkseungsoon", lead: true },
  { name: "안영수", role: "이사장", business: "Florence Cleaners", photo: "people/ahnyoungsoo", lead: true },
  { name: "이수연", role: "대내부회장", business: "Parkdale Cleaners", photo: "people/soohyunlee" },
  { name: "임경식", role: "대외부회장", business: "231st Cleaners", photo: "people/limkyungsik" },
  { name: "박동빈", role: "대외부회장", business: "Merritt Cleaners", photo: "people/parkdongbin" },
  { name: "한수화", role: "부이사장", business: "Rego Forest Cleaners" },
  { name: "김광식", role: "이사", business: "Maison Cleaners", photo: "people/kimkwangsik" },
  { name: "반진일", role: "이사", business: "Ace Cleaners", photo: "people/banjinil" },
  { name: "최정봉", role: "이사", business: "Potisman Cleaners" },
  { name: "김학조", role: "이사", business: "Great Dry Cleaners" },
  { name: "송동신", role: "이사", business: "ANN Cleaners", photo: "people/songdongshin" },
  { name: "홍재창", role: "이사", business: "Creft 2 Cleaners" },
  { name: "곽기영", role: "이사", business: "Prime Cleaners", photo: "people/kwakkiyoung" },
  { name: "손명식", role: "이사", business: "Evergreen Cleaners", photo: "people/sonmyungsik" },
  { name: "박종연", role: "이사", business: "Swan Cleaners", photo: "people/parkjongyeon" },
]

/** 전직 협회장 명단 (연혁 page), newest first */
export const presidents: { years: string; terms: string; name: string }[] = [
  { years: "2021~2026", terms: "제30~31대", name: "김순규" },
  { years: "2019", terms: "제29대", name: "정인영" },
  { years: "2017", terms: "제28대", name: "고병근" },
  { years: "2015", terms: "제27대", name: "박상석" },
  { years: "2013", terms: "제26대", name: "김상균" },
  { years: "2011", terms: "제25대", name: "정영훈" },
  { years: "2009", terms: "제24대", name: "강성규" },
  { years: "2007", terms: "제23대", name: "전창덕" },
  { years: "2005", terms: "제21·22대", name: "전석근" },
  { years: "2003", terms: "제20대", name: "김준현" },
  { years: "2001", terms: "제19대", name: "김영환" },
  { years: "2000", terms: "제17·18대", name: "연인선" },
  { years: "1996", terms: "제15·16대", name: "이무림" },
  { years: "1992", terms: "제14대", name: "조희일" },
  { years: "1990", terms: "제12·13대", name: "이무림" },
  { years: "1988", terms: "제10·11대", name: "김시용" },
  { years: "1986", terms: "제9대", name: "김택수" },
  { years: "1985", terms: "제8대", name: "김흥식" },
  { years: "1984", terms: "제7대", name: "김충재" },
  { years: "1983", terms: "제6대", name: "박태식" },
  { years: "1981", terms: "제4·5대", name: "오해영" },
  { years: "1980", terms: "제3대", name: "한경구" },
  { years: "1979", terms: "제2대", name: "김경국" },
  { years: "1978", terms: "제1대", name: "이용범" },
]

export type Partner = {
  name: string
  kind: string
  lines: string[]
  phones: string[]
  contact?: string
}

/** 협력 업체 (협회소개 page) */
export const partners: Partner[] = [
  { name: "CleanAir Supply", kind: "서플라이 · 장비", lines: ["서플라이, 파트, 장비, 케미칼 등 36년 전통", "Sankosha, Miele, Fulton, Wascomat, Forenta, Rema"], phones: ["201-461-9766"] },
  { name: "INNO CLEAN", kind: "드라이클리닝 머신", lines: ["Dry Cleaning Machine (하이드로카본)"], phones: ["201-492-0200"], contact: "김광휘 이사" },
  { name: "한미 보일러", kind: "보일러", lines: ["오직 보일러 한 길만 걷고 있습니다.", "보일러의 모든 것"], phones: ["917-693-0041"], contact: "대표 박진현" },
  { name: "US Boiler & Welding", kind: "보일러 · 용접", lines: ["판매, 수리, 용접", "Handhole Repair Welding", "National Board Stamp #R4540"], phones: ["718-218-6464"], contact: "대표 김병욱" },
  { name: "New Classic Distributor Supply", kind: "서플라이", lines: ["Hangers, Chemicals and more (최저가)"], phones: ["718-429-3618"] },
  { name: "New York Machinery", kind: "장비", lines: ["Total Dry Cleaning and Laundry Solution with Advanced Automation"], phones: ["973-375-1111"] },
  { name: "ARC 종합보험", kind: "보험", lines: ["세탁소 업소보험, 종업원 상해보험", "카톡 ID: ARCUW"], phones: ["516-726-1500"] },
  { name: "베스트 종합보험", kind: "보험", lines: ["모든 종류의 보험, 사업체 및 개인보험 취급"], phones: ["718-321-3385"], contact: "대표 박상호" },
  { name: "켈리강 보험 · 사회복지서비스", kind: "보험 · 복지", lines: ["메디케이드, 메디케어 상담", "실업수당 및 푸드스탬프 신청대행", "소셜 연금 상담"], phones: ["917-797-0718"] },
  { name: "이화경 노동법 변호사", kind: "법률", lines: ["전국노동관계위원회 10년 경력", "Member of NY/NJ State Bar Association"], phones: ["201-363-0101", "201-482-8797"] },
  { name: "세정회계법인", kind: "회계", lines: ["세무 보고, 관리, 상담", "여러분의 든든한 조력자가 되어 드리겠습니다."], phones: ["718-207-6688"] },
  { name: "FIRMUS CARD", kind: "카드 결제", lines: ["정직한 Credit Card Service"], phones: ["201-638-7409"], contact: "Paul Jung" },
  { name: "성북동 식당", kind: "식당", lines: ["소문난 맛집, Korean BBQ", "240-25 Northern Blvd, Little Neck"], phones: ["718-224-7900"] },
]

export type EventItem = {
  date: string // ISO yyyy-mm-dd
  time: string
  title: string
  place: string
  news?: string // slug in /news
}

/** 협회행사 page, newest first */
export const events: EventItem[] = [
  // CONFIRM: source address reads "22-06 College Point, Queens, NY 11356"
  { date: "2026-10-18", time: "오후 3:00 ~ 6:00", title: "세탁협회 BBQ Party", place: "22-06 College Point, Queens, NY 11356" },
  { date: "2026-06-21", time: "오후 3:00 ~ 6:00", title: "정기 세미나 (은퇴 자산관리)", place: "민주평통 후러싱 사무실", news: "2026-06-21" },
  { date: "2026-01-11", time: "오후 4:00 ~ 7:00", title: "2026 신년 모임", place: "산수갑산 2 (노던 블러바드 171가)", news: "2026-01-11" },
  { date: "2025-09-07", time: "오후 4:00 ~ 6:00", title: "이사회 모임", place: "거성중식당 (베이사이드)", news: "2025-09-07" },
  { date: "2025-02-23", time: "오후 3:00 ~ 5:00", title: "노동법 세미나", place: "민주평통 후러싱 사무실", news: "2025-02-23" },
  { date: "2025-01-12", time: "오후 5:00 ~ 9:00", title: "세탁인 신년 파티", place: "DMOS (구 대동연회장)", news: "2025-01-12" },
  { date: "2024-10-20", time: "오후 5:00 ~ 7:00", title: "세탁인 모임", place: "베이사이드 삼원각", news: "2024-10-20" },
  { date: "2024-05-05", time: "오후 3:00 ~ 5:00", title: "웻크린 세미나", place: "715 Saw Mill River Rd, Ardsley, NY 10502", news: "2024-05-05" },
  { date: "2024-04-27", time: "오후 6:30 ~ 8:30", title: "4월 세탁인 저녁모임", place: "베이사이드 삼원각", news: "2024-04-27" },
  { date: "2024-04-02", time: "오후 1:00 ~ 3:00", title: "시정부와의 간담회", place: "One Liberty Plaza 11층, SBS", news: "2024-04-02" },
  { date: "2024-02-25", time: "오후 3:00 ~ 6:00", title: "구글 프로필 셋팅 세미나", place: "민주평통 협의회 사무실", news: "2024-02-25" },
  { date: "2024-02-09", time: "오후 7:00 ~ 9:00", title: "2024 전체 임원회의", place: "후러싱 소재 식당 (장소 개별 통보)" },
  { date: "2024-02-02", time: "오후 2:00 ~ 3:00", title: "NY Care 옷 전달 행사", place: "NY Care Warehouse (맨해튼)", news: "2024-02-02" },
  { date: "2023-12-09", time: "오후 7:00 ~ 10:00", title: "2023 세탁인 송년 모임", place: "후러싱 삼원각 지하 연회장" },
  { date: "2023-11-27", time: "오전 9:00 ~ 오후 8:00", title: "난민을 위한 겨울옷 수거 행사", place: "각 지역별 옷 수거 업소" },
  { date: "2023-07-29", time: "오후 6:00 ~ 10:00", title: "제1회 세탁인 저녁초대 모임", place: "베이사이드 삼원각" },
  { date: "2023-06-25", time: "오후 7:30 ~ 9:30", title: "영화 상영 “Happy Cleaners”", place: "Murray Hill LIRR Station" },
  // CONFIRM: 연혁 dates this press conference May 24, the event listing May 21
  { date: "2023-05-21", time: "오후 4:00 ~ 5:00", title: "소상공인 지원법안 기자회견", place: "156-50 Northern Blvd, Flushing, NY 11354" },
  { date: "2023-02-26", time: "오후 3:00 ~ 5:00", title: "2월 세탁인 모임 & 세미나", place: "민주평통 협의회 사무실" },
]

/** Next gathering, per 2026. 1. 11 report: "차기 세탁협회 전체 모임은 내년 1월에 이·취임식에 맞춰 추진". Date not announced. */
export const nextGathering = {
  label: "2027년 1월 · 이취임식 겸 전체 모임 추진 중",
  note: "날짜와 장소는 확정되는 대로 공지합니다.",
}

export type TimelineEntry = { date: string; title: string; body?: string; image?: string }
export type TimelineYear = { year: string; entries: TimelineEntry[] }

/** 연혁 page (abridged wording, facts unchanged) */
export const timeline: TimelineYear[] = [
  {
    year: "1978",
    entries: [{ date: "4. 15", title: "뉴욕 Dry Cleaners 협의회 발기총회", body: "제1대 이용범 회장과 함께 협회가 출범했습니다." }],
  },
  {
    year: "2018",
    entries: [{ date: "8월", title: "협회장배 낚시대회", body: "회원들의 친목과 화합을 위한 낚시대회가 브루클린 쉽스헤드 베이에서 열렸습니다.", image: "story/fishing-2018" }],
  },
  {
    year: "2019",
    entries: [{ date: "12. 22", title: "제29대 정인영 회장 취임", body: "취임식이 대동연회장에서 열렸습니다.", image: "story/inauguration-2019" }],
  },
  {
    year: "2020",
    entries: [
      { date: "1. 5", title: "협회 홈페이지 개설", body: "각종 정보와 협회의 기록을 보존해 지속 가능한 협회로 발전하기로 했습니다." },
      { date: "1. 5", title: "KCS, YMCA, 가정상담소 후원", body: "각 $1,000씩 후원금을 전달해 동포사회에 기여하는 협회로 발돋움했습니다." },
      { date: "8. 23", title: "협회 대표전화 개통", body: "회원 편의를 위해 대표 전화 929-502-8322를 개설했습니다." },
      { date: "10. 19", title: "장비업체 및 유관업체 간담회", body: "후러싱 황금어장에서 서로의 상황을 이해하고 협력하는 계기를 마련했습니다." },
      { date: "12. 11", title: "시정부와 Zoom 미팅", body: "FDNY, DEP, SBS 등 업계 관련 기관에 회원들의 요구 사항을 강력히 전달했습니다." },
      { date: "12. 21", title: "Final Perc Machine Shut Down", body: "협회의 숱한 노력에도 주상복합 건물의 perc machine 사용이 종료되었습니다." },
    ],
  },
  {
    year: "2021",
    entries: [
      { date: "1. 5", title: "화상 시무식 및 신년 업무계획 발표", body: "코로나19로 시무식을 화상으로 열었습니다." },
      { date: "5. 9", title: "Shoes Seminar (Sneaker Clean)", body: "신규 수익 창출을 위한 세미나에 많은 분들이 참여했습니다." },
      { date: "7. 18", title: "세탁협회 골프대회", body: "Pineridge Golf Course에 100여 분이 참여했고, 홀인원도 나왔습니다.", image: "story/golf-2021" },
      { date: "11. 18", title: "총회 및 제30대 신임회장 추대", body: "김순규 수석부회장을 제30대 회장으로 추대했습니다." },
      { date: "12. 12", title: "세탁인의 밤 및 제30대 회장 취임", body: "베이사이드 KCS에서 열렸습니다.", image: "story/inauguration-2021" },
    ],
  },
  {
    year: "2022",
    entries: [
      { date: "2. 13", title: "Right to Know, DEP CATS 세미나", body: "회원들이 CATS 등록, 수정, 폐기, 재발급에 직접 대응하도록 교육했습니다." },
      { date: "3. 31", title: "협회 소식지 메일 발송 시작", body: "매달 한 번씩 협회 소식과 세탁 정보를 보내기 시작했습니다." },
      { date: "4. 21", title: "정회원을 위한 만찬", body: "SBS의 소상인 지원 세미나와 공동구매 설명회가 함께 열렸습니다." },
      { date: "8. 21", title: "세탁협회 야유회", body: "코로나와 물류대란을 견뎌낸 세탁인들을 위로하는 자리였습니다. 초대 회장단의 오해영 회장도 함께했습니다." },
      { date: "9. 26", title: "SBS 케빈 김 국장과의 만남", body: "세탁 업계의 현안을 전달하고 협력을 약속받았습니다." },
      { date: "12. 6", title: "Chinese Laundry Association과의 만남", body: "공동구매로 회원 혜택을 넓히기 위해 협력하기로 했습니다." },
    ],
  },
  {
    year: "2023",
    entries: [
      { date: "2. 26", title: "2023 세탁인 모임", body: "Right to Know, CATS, MWBE 관련 정보를 나눴습니다." },
      { date: "5. 24", title: "소상공인 지원법 기자회견", body: "환경법 강화에 따른 시설 비용 지원 법안의 조속한 처리를 네일협회와 함께 촉구했습니다.", image: "story/press-2023" },
      { date: "7. 29", title: "세탁인 저녁 모임 시작", body: "반응이 좋아 정기 모임으로 이어가기로 했습니다." },
      { date: "10. 1", title: "난민 지원 옷 수거 행사", body: "뉴욕에 온 난민들을 위한 옷 수거를 시작했습니다." },
      { date: "12. 9", title: "2023 송년의 밤", body: "역대 회장님들을 모시고 귀한 시간을 가졌습니다." },
    ],
  },
  {
    year: "2024",
    entries: [
      { date: "2. 2", title: "NY Care 옷 전달식", body: "론 김 주하원의원, AAF와 함께 난민을 위한 옷 95박스를 전달했습니다.", image: "story/nycare-clothes-2024" },
      { date: "2. 25", title: "2024 세미나", body: "RTK 보고와 구글 비지니스 등록을 다뤘습니다." },
      { date: "4. 2", title: "시정부 간담회", body: "회원들의 어려움을 시정부에 직접 전달하고 협조를 요청했습니다.", image: "story/sbs-2024" },
      { date: "4. 27", title: "론 김 주하원의원과 현안 논의" },
      { date: "5. 5", title: "Wet Clean 세미나", body: "Evergreen Cleaners 손명식 사장의 진행으로 열렸습니다.", image: "story/wetclean-2024" },
    ],
  },
  {
    year: "2025",
    entries: [
      { date: "1. 12", title: "2025 신년하례 및 파티", body: "DMOS에서 120여 명이 함께했습니다.", image: "story/newyear-2025" },
      // CONFIRM: 연혁 and gallery say Feb 13, the notice and report say Feb 23
      { date: "2. 23", title: "노동법 세미나", body: "이화경 변호사가 노동법 전반을, AAF 김아영 국장이 서류미비자 단속 대응을 설명했습니다." },
      { date: "12. 7", title: "임시이사회 및 임원회", body: "현 회장(김순규)의 1년 유임을 결정했습니다." },
    ],
  },
  {
    year: "2026",
    entries: [
      { date: "1. 11", title: "2026 신년모임", body: "이사장 연임과 새 이사진 선임, 보험 공동구매 추진을 공표했습니다.", image: "story/newyear-2026" },
      { date: "3. 19", title: "DOB와 보일러 인스펙션 Zoom 미팅", body: "샌드라 웅 의원실과 함께 인스펙션 다변화를 요구했습니다." },
      { date: "5. 19", title: "K-Radio 생활백서 출연", body: "보일러 정기 검사, 가게 보험, 보안게이트 투명화 법을 알렸습니다." },
      { date: "6. 21", title: "은퇴 준비 세미나" },
    ],
  },
]

export const social: { label: string; href: string }[] = []

export type DocRef = { cat: "notice" | "edu" | "equip"; uid: number }
export type HelpItem = {
  id: string
  q: string
  know: string[]
  docs: DocRef[]
  news?: string[]
  partners?: string[]
  email?: { subject: string; label: string }
}

/**
 * 도움받기: member problems mapped to the association's own guides, reports
 * and partners. Every statement comes from kcany.org posts and resources.
 */
export const help: HelpItem[] = [
  {
    id: "ticket",
    q: "시정부 티켓이나 벌금 고지서를 받았어요",
    know: [
      "세탁소는 빌딩국(DOB), 환경보호국(DEP), 소방국(FDNY), 소비자보호국 등 여러 기관과 연결되어 있습니다. 협회가 티켓 유형과 벌금 내용을 한국어로 정리해 두었습니다.",
      "보일러 검사 결과를 수년간 확인하지 않아 지난 6년치 벌금 $6,000을 한꺼번에 받은 회원 업소도 있었습니다. 혼자 고민하지 말고 협회에 먼저 연락해 주세요.",
    ],
    docs: [{ cat: "edu", uid: 4 }, { cat: "edu", uid: 28 }, { cat: "edu", uid: 8 }],
    news: ["2024-04-02", "2024-03-04"],
  },
  {
    id: "boiler",
    q: "보일러 인스펙션 결과는 어떻게 확인하나요?",
    know: [
      "검사를 받은 뒤 결과가 FAILED여도 따로 알려 주는 곳이 없습니다. DOB NOW에 로그인해 진행 상황을 직접 확인해야 합니다.",
      "FAILED 상태로 그 해를 넘기면 $1,000 벌금이 부과됩니다. 협회는 DOB와 만나 보일러 인스펙션 다변화를 계속 요구하고 있습니다.",
    ],
    docs: [{ cat: "equip", uid: 19 }, { cat: "equip", uid: 21 }, { cat: "equip", uid: 32 }, { cat: "equip", uid: 24 }, { cat: "equip", uid: 23 }, { cat: "equip", uid: 20 }],
    news: ["2024-07-21", "2026-03-19"],
    partners: ["한미 보일러", "US Boiler & Welding"],
  },
  {
    id: "insurance",
    q: "보험사에서 갱신 거절(퇴출) 통보를 받았어요",
    know: [
      "보험사에서 퇴출되면 보일러 인스펙션과 연계된 새 보험사를 찾기가 어렵습니다.",
      "협회가 보험사와 함께 가게보험과 종업원 상해보험 공동가입 프로그램을 추진하고 있습니다. 종업원 상해보험은 손실률이 낮으면 환급도 받을 수 있습니다. 보험 Policy 사본을 협회 이메일로 보내 주세요.",
    ],
    docs: [{ cat: "notice", uid: 58 }],
    news: ["2025-09-07", "2026-01-11"],
    partners: ["ARC 종합보험", "베스트 종합보험"],
    email: { subject: "보험 공동가입 Policy 제출", label: "Policy 이메일로 보내기" },
  },
  {
    id: "labor",
    q: "직원을 고용하고 있어요 (최저임금 · 노동법)",
    know: [
      "해마다 바뀌는 최저임금 포스터를 출력해 가게 앞에 붙여야 불이익을 당하지 않습니다. 직원 유급 병가 고지문(한국어)과 I-9 작성 방법도 정리해 두었습니다.",
      "종업원이 업주를 상대로 하는 임금 청구 소송에 대한 정보와 노동법 세미나 내용, 노동법 변호사 연락처를 참고하세요.",
    ],
    docs: [{ cat: "edu", uid: 65 }, { cat: "edu", uid: 57 }, { cat: "edu", uid: 56 }, { cat: "edu", uid: 38 }],
    news: ["2025-02-23"],
    partners: ["이화경 노동법 변호사"],
  },
  {
    id: "license",
    q: "라이센스 갱신과 장비 규정이 궁금해요 (Perc · 하이드로카본)",
    know: [
      "Perc 머신 업소는 Owner & Manager, Operator 라이센스를, 하이드로카본 업소는 C93과 A23(에어 컴프레서) 라이센스를 유지해야 합니다. 만료일 전에 꼭 재발급 신청하세요.",
      "주정부(NYSDEC) 세탁소 규정, 소방국이 정의하는 세탁소, DEC 인스펙션 요령도 한국어로 옮겨 두었습니다.",
    ],
    docs: [{ cat: "edu", uid: 36 }, { cat: "edu", uid: 41 }, { cat: "edu", uid: 30 }, { cat: "edu", uid: 6 }, { cat: "edu", uid: 3 }, { cat: "edu", uid: 9 }, { cat: "edu", uid: 7 }],
    partners: ["INNO CLEAN", "CleanAir Supply"],
  },
  {
    id: "rtk",
    q: "Right to Know 보고와 DEP CATS는 어떻게 하나요?",
    know: [
      "협회는 매년 2월 중순 Right to Know 보고 준비 세미나를 열고, 세미나 현장에서 접수를 돕기도 합니다.",
      "DEP CATS(Clean Air Tracking System)에서 Air Permit 신청, 갱신, 수정을 직접 할 수 있습니다.",
    ],
    docs: [{ cat: "edu", uid: 5 }, { cat: "notice", uid: 43 }],
    news: ["2024-02-25"],
  },
  {
    id: "card",
    q: "카드 수수료를 줄이고 싶어요 (Cash Discount Program)",
    know: [
      "현금 할인 방식으로 카드 수수료를 고객이 부담하도록 하는 프로그램입니다. 규정을 어기면 티켓을 받을 수 있으니 위반 사례를 꼭 확인하세요.",
    ],
    docs: [{ cat: "edu", uid: 31 }, { cat: "edu", uid: 42 }, { cat: "notice", uid: 25 }],
    partners: ["FIRMUS CARD"],
  },
  {
    id: "gate",
    q: "보안게이트(셔터) 70% 투명화 법이 궁금해요",
    know: [
      "Local Law 75 of 2009는 상업용 건물 보안 셔터의 투명도 기준을 정한 법입니다. 2026년 5월 협회 공지에 따르면 시행이 일시 보류되었습니다.",
    ],
    docs: [{ cat: "notice", uid: 67 }, { cat: "notice", uid: 68 }],
    news: ["2026-05-19"],
  },
]

/** English summary for city agencies, elected officials, press and vendors. */
export const english = {
  title: "The Korean Cleaners Association of New York",
  lede: "Since 1978, KCANY has represented Korean-owned dry cleaners across New York City: speaking for them before city and state agencies, translating regulations into Korean, and bringing owners together.",
  facts: [
    { k: "Founded", v: "April 15, 1978" },
    { k: "Korean-owned cleaners in the NYC area", v: "1,000+" },
    { k: "Current board", v: "31st term" },
    { k: "Office", v: "1332 Nostrand Ave., Brooklyn, NY 11226" },
  ],
  work: [
    { t: "Advocacy", b: "Members of the board meet regularly with city agencies, including the Department of Small Business Services, the Department of Buildings, DEP and FDNY, on boiler inspections, ticketing, and Korean-language access to licensing exams." },
    { t: "Education", b: "Annual Right to Know and DEP CATS seminars, plus workshops on labor law, I-9 compliance, wet cleaning, DOB NOW accounts and retirement planning, all in Korean." },
    { t: "Shared benefits", b: "A group program for store and workers' compensation insurance, group purchasing of supplies, and guidance on Cash Discount Programs and MWBE certification." },
    { t: "Community", b: "New Year and year-end gatherings, golf and fishing tournaments, and charity drives, including 95 boxes of winter clothing donated to NY Care in 2024 with Assemblymember Ron Kim and the Asian American Federation." },
  ],
  record: [
    { d: "Mar 2026", t: "Zoom meeting with DOB and Council Member Sandra Ung's office on boiler inspections and insurers" },
    { d: "Apr 2024", t: "Roundtable with city agencies at the SBS office, One Liberty Plaza" },
    { d: "Feb 2024", t: "Roundtable with the Mayor of New York City" },
    { d: "Feb 2024", t: "Winter clothing donation for newly arrived refugees, delivered to NY Care" },
    { d: "May 2023", t: "Press conference with nail salon owners urging passage of a bill to help small businesses pay for new environmental requirements" },
  ],
  contactNote: "We work in Korean and English. Email is the best way to reach the board.",
}
