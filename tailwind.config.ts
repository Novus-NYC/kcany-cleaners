import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // literal values (mirroring :root in globals.css) so opacity modifiers like bg-ink/90 work
      colors: {
        ink: "#0f1b2d",
        "ink-2": "#172741",
        navy: "#1e3a68",
        paper: "#f4f0e6",
        "paper-2": "#e9e3d4",
        coral: "#e0603c",
        "coral-deep": "#b8401f",
        canary: "#f2c230",
        steam: "#e8eef6",
        muted: "#5b6474",
        "muted-dark": "#a9b4c6",
        line: "rgba(15, 27, 45, 0.14)",
        "line-dark": "rgba(232, 238, 246, 0.16)",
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
