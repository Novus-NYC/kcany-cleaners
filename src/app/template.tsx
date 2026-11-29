/** Re-mounts on every navigation, so each page arrives with the same press-line entry. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="press-line" aria-hidden="true" />
      <div className="page-enter">{children}</div>
    </>
  )
}
