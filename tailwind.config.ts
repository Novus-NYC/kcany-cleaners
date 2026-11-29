import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // literal values (mirroring :root in globals.css) so opacity modifiers like bg-ink/90 work
      colors: {
        ink: "#022862",
        "ink-2": "#0a3474",
        paper: "#ffffff",
        "paper-2": "#ebf1f9",
        blue: "#09588a",
        sky: "#6ab2e0",
        steam: "#eef4fa",
        muted: "#525d6b",
        "muted-dark": "#b3c5dc",
        line: "rgba(2, 40, 98, 0.14)",
        "line-dark": "rgba(238, 244, 250, 0.18)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Noto Serif KR", "serif"],
        sans: ["var(--font-sans)", "IBM Plex Sans KR", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { shell: "78rem" },
      spacing: { nav: "var(--nav-h)" },
      transitionTimingFunction: { press: "cubic-bezier(.2,.7,.2,1)" },
    },
  },
  plugins: [],
}
export default config
