import { Search } from "lucide-react";

const inputClass =
  "h-10 w-full rounded-full border border-outline-subtle bg-obsidian-card pl-10 pr-4 font-body text-body-sm text-ink-primary transition-colors duration-state-change placeholder:text-ink-muted focus:border-violet-accent focus:outline-none focus:ring-2 focus:ring-violet-glow";

export default function SearchInput({ value, onChange, placeholder = "Search...", label, className = "" }) {
  return (
    <div className={`min-w-0 ${className}`}>
      {label && (
        <label className="mb-1.5 block font-body text-xs font-medium text-ink-muted">{label}</label>
      )}
      <div className="relative">
        <Search
          size={17}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
          aria-hidden
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
      </div>
    </div>
  );
}
