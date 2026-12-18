export default function ServicesPillList({ services = [], servicesCount = 0, max = 3 }) {
  if (!services?.length && !servicesCount) {
    return <span className="text-ink-muted">—</span>;
  }

  const shown = services.slice(0, max);
  const extra = (servicesCount || services.length) - shown.length;

  return (
    <div className="flex flex-wrap gap-1">
      {shown.map((title) => (
        <span
          key={title}
          className="inline-flex rounded-full bg-obsidian-elevated px-2 py-0.5 font-body text-xs font-medium text-ink-primary"
        >
          {title}
        </span>
      ))}
      {extra > 0 && (
        <span className="inline-flex rounded-full bg-violet-glow px-2 py-0.5 font-body text-xs font-medium text-violet-accent">
          +{extra} More
        </span>
      )}
    </div>
  );
}
