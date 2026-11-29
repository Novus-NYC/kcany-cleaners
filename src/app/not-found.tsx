import Link from "next/link"

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink pt-nav text-steam" data-theme="dark">
      <div className="shell">
        <p className="tag">No. 404</p>
        <h1 className="mt-6 text-[2.6rem] font-black sm:text-[3.6rem]">찾으시는 페이지가 없습니다.</h1>
        <p className="mt-4 max-w-[34rem] text-steam/80">주소가 바뀌었거나 정리된 페이지일 수 있습니다. 아래에서 다시 찾아보세요.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">홈으로</Link>
          <Link href="/resources" className="btn btn-ghost">자료실</Link>
          <Link href="/contact" className="btn btn-ghost">문의</Link>
        </div>
      </div>
    </section>
  )
}
