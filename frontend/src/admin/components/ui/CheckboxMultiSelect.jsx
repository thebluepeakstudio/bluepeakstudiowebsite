export default function CheckboxMultiSelect({
  label,
  value = [],
  onChange,
  options = [],
  required,
  description,
  columns = 2,
}) {
  const selected = Array.isArray(value) ? value : [];

  const toggle = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter((item) => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const gridClass = columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  return (
    <div>
      {label && (
        <label className="mb-1 block text-sm font-medium text-admin-text">
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
      )}
      {description && <p className="mb-2 text-xs text-admin-textMuted">{description}</p>}
      <div className={`grid grid-cols-1 gap-2 ${gridClass}`}>
        {options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-2.5 rounded-card border px-3 py-2.5 text-sm transition-colors ${
                checked
                  ? "border-violet-accent bg-violet-glow text-violet-accent"
                  : "border-outline-subtle bg-obsidian-card hover:border-violet-accent/40 hover:bg-obsidian-elevated/40"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(option)}
                className="h-4 w-4 shrink-0 rounded border-outline-subtle text-violet-accent focus:ring-violet-glow"
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
