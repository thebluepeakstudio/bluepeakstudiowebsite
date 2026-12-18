export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-gutter-xs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`rounded-full px-gutter-md py-2 font-body text-body-sm font-medium transition-colors duration-state-change ${
            active === tab.id
              ? "bg-pill-surface text-pill-ink"
              : "text-ink-secondary hover:bg-obsidian-elevated hover:text-ink-primary"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
