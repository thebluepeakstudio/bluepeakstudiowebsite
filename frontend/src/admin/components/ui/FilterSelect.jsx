export default function FilterSelect({ label, value, onChange, options, className = "", compact = false }) {
  const normalized = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );
  const hasEmptyOption = normalized.some((o) => o.value === "");

  return (
    <div className={`min-w-0 ${className}`}>
      {label && (
        <label
          className={`block font-medium text-ink-muted ${
            compact ? "mb-0.5 text-[10px] uppercase tracking-wide" : "mb-1.5 text-xs"
          }`}
        >
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full min-w-0 border border-outline-subtle bg-obsidian-card font-body text-ink-primary transition-colors duration-state-change focus:border-violet-accent focus:outline-none focus:ring-2 focus:ring-violet-glow ${
          compact ? "h-8 rounded-full px-3 text-xs" : "h-10 rounded-full px-4 text-body-sm"
        }`}
      >
        {!hasEmptyOption && <option value="">All</option>}
        {normalized.map((opt) => (
          <option key={opt.value ?? opt.label} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
