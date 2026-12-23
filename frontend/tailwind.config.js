/** Colors resolve to CSS variables (see src/tailwind.css) so the CRM can swap them for its dark theme. */
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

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
          primary: v("accent"),
          primaryDark: v("accent-strong"),
          surface: v("card"),
          muted: v("elevated"),
          border: v("outline"),
          text: v("ink"),
          textMuted: v("ink-muted"),
          secondary: v("ink-secondary"),
          glow: v("glow"),
          canvas: v("canvas"),
        },
        obsidian: v("canvas"),
        "obsidian-elevated": v("elevated"),
        "obsidian-card": v("card"),
        "violet-glow": v("glow"),
        "violet-accent": v("accent"),
        "brand-cyan": v("cyan"),
        "ink-primary": v("ink"),
        "ink-secondary": v("ink-secondary"),
        "ink-muted": v("ink-muted"),
        "outline-subtle": v("outline"),
        "pill-surface": v("pill"),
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