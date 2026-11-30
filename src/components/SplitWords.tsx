import { Fragment } from "react"

/**
 * Splits a headline into words that rise out of a clipped line, in order.
 * Text stays real text; "\n" starts a new line. `accentLine` colours one line.
 */
export default function SplitWords({
  text,
  accentLine,
  accentClass = "text-sky",
  lock,
}: {
  text: string
  accentLine?: number
  accentClass?: string
  /** hand-broken lines that must not re-wrap on phones (see .split-line--lock) */
  lock?: boolean
}) {
  let wi = 0
  const lines = text.split("\n")
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          <span className={`${lock ? "split-line--lock" : ""} ${li === accentLine ? accentClass : ""}`.trim() || undefined}>
            {line.split(" ").map((w, i, arr) => (
              <Fragment key={i}>
                <span className="split-w">
                  <span style={{ ["--wi" as string]: wi++ }}>{w}</span>
                </span>
                {i < arr.length - 1 && " "}
              </Fragment>
            ))}
          </span>
        </Fragment>
      ))}
    </>
  )
}
