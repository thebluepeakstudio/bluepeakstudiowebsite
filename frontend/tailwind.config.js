/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./crm.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        admin: {
          primary: "#2563eb",
          primaryDark: "#1d4ed8",
          surface: "#ffffff",
          muted: "#f1f5f9",
          border: "#e2e8f0",
          text: "#0f172a",
          textMuted: "#64748b",
        },
        obsidian: "#F6F4EF",
        "obsidian-elevated": "#EDEAE3",
        "obsidian-card": "#FFFFFF",
        "violet-glow": "#E6F4FE",
        "violet-accent": "#1D2B8C",
        "brand-cyan": "#0369A1",
        "ink-primary": "#141726",
        "ink-secondary": "#474D66",
        "ink-muted": "#5C6278",
        "outline-subtle": "#E2DFD7",
        "pill-surface": "#1D2B8C",
        "pill-ink": "#FFFFFF",
      },
      borderRadius: {
        card: "18px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "card-pad": "28px",
        "section-md": "72px",
        "section-lg": "112px",
        "page-margin": "40px",
      },
      fontFamily: {
        display: ['"Syne"', "sans-serif"],
        expressive: ['"Instrument Serif"', "serif"],
        body: ['"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      fontSize: {
        "hero-xl": ["76px", { lineHeight: "76px", letterSpacing: "-2px", fontWeight: "800" }],
        "hero-xl-mobile": ["40px", { lineHeight: "42px", letterSpacing: "-1px", fontWeight: "800" }],
        "display-lg": ["52px", { lineHeight: "56px", letterSpacing: "-1.5px", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "36px", letterSpacing: "-0.75px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "30px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "mono-xs": ["12px", { lineHeight: "16px", letterSpacing: "0.12em", fontWeight: "500" }],
        "label-pill": ["13px", { lineHeight: "16px", letterSpacing: "0.08em", fontWeight: "700" }],
      },
      transitionDuration: {
        "state-change": "150ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
      },
      maxWidth: {
        site: "1280px",
      },
    },
  },
  plugins: [],
};