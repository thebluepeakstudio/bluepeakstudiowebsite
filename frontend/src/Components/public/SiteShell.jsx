export function SiteContainer({ children, className = "" }) {
  return (
    <div className={`max-w-site mx-auto px-gutter-md md:px-page-margin ${className}`}>{children}</div>
  );
}

export function SectionMeta({ index, label, onDark = false }) {
  const indexClass = onDark ? "text-pill-ink/80" : "text-ink-muted";
  const labelClass = onDark ? "text-pill-ink" : "text-ink-secondary";
  return (
    <div className="flex items-center justify-center gap-gutter-sm">
      <span className={`font-mono text-mono-xs ${indexClass}`}>{index}</span>
      <span className={`font-mono text-mono-xs uppercase ${labelClass}`}>{label}</span>
    </div>
  );
}

export function PillButton({ as: Component = "button", children, className = "", type = "button", ...props }) {
  return (
    <Component
      {...(Component === "button" ? { type } : {})}
      className={`inline-flex items-center justify-center rounded-full bg-pill-surface text-pill-ink px-gutter-xl py-3.5 font-body text-label-pill uppercase transition-transform duration-state-change ease-state-change hover:scale-[1.02] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-accent ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function MaterialIcon({ name, className = "" }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}