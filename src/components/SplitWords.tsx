import { Fragment } from "react"

/**
 * Splits a headline into words that rise out of a clipped line, in order.
 * Text stays real text; "\n" starts a new line. `accentLine` colours one line.
 */
export default function SplitWords({ text, accentLine, accentClass = "text-canary" }: { text: string; accentLine?: number; accentClass?: string }) {
  let wi = 0
  const lines = text.split("\n")
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          <span className={li === accentLine ? accentClass : undefined}>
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
