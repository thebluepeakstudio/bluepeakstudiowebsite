export default function Card({ children, className = "", title, subtitle, action }) {
  return (
    <div
      className={`overflow-hidden rounded-card border border-outline-subtle bg-obsidian-card ${className}`}
    >
      {(title || action) && (
        <div className="flex flex-col gap-gutter-md p-gutter-lg sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex flex-col gap-gutter-xs">
            {title && (
              <h3 className="font-body text-body-lg font-bold text-ink-primary">{title}</h3>
            )}
            {subtitle && <p className="font-body text-body-sm text-ink-secondary">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={title || action ? "border-t border-outline-subtle p-gutter-lg" : "p-gutter-lg"}>
        {children}
      </div>
    </div>
  );
}

export function StatCard({ title, value, icon: Icon, trend, className = "", compact = false }) {
  return (
    <article
      className={`flex flex-col rounded-card border border-outline-subtle bg-obsidian-card ${
        compact ? "gap-1 p-gutter-md" : "gap-gutter-sm p-gutter-lg"
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-gutter-sm">
        <span
          className={`font-body font-medium text-ink-secondary ${
            compact ? "text-xs leading-tight" : "text-body-sm"
          }`}
        >
          {title}
        </span>
        {Icon && !compact ? (
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-glow text-violet-accent">
            <Icon size={16} aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <span
        className={`font-body font-bold tabular-nums text-ink-primary ${
          compact ? "text-xl leading-tight tracking-tight sm:text-2xl" : "text-display-lg-mobile"
        }`}
      >
        {value}
      </span>
      {trend ? <span className="font-body text-body-sm text-brand-cyan">{trend}</span> : null}
    </article>
  );
}
