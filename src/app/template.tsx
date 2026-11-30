/** Re-mounts on every navigation: each page comes off the press as a navy plate slides away to the right. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="page-plate" aria-hidden="true" />
      <div className="page-enter">{children}</div>
    </>
  )
}
