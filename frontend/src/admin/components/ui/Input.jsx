const controlClass =
  "w-full border border-outline-subtle bg-obsidian-card px-4 py-2.5 font-body text-body-sm text-ink-primary transition-colors duration-state-change focus:border-violet-accent focus:outline-none focus:ring-2 focus:ring-violet-glow disabled:cursor-not-allowed disabled:bg-obsidian-elevated disabled:text-ink-muted";

const inputClass = `${controlClass} rounded-full`;
const boxClass = `${controlClass} rounded-card`;

export function RequiredMark() {
  return (
    <span className="text-red-500" aria-hidden="true">
      {" "}
      *
    </span>
  );
}

function stripRequiredFromLabel(label) {
  if (typeof label !== "string") return label;
  return label.replace(/\s*\*$/, "");
}

function FieldWrapper({ label, hint, error, required, className = "", children }) {
  return (
    <div className={`flex min-w-0 flex-col ${className}`}>
      {label && (
        <label className="mb-1.5 block min-h-[1.25rem] font-body text-body-sm font-medium leading-5 text-ink-primary">
          {stripRequiredFromLabel(label)}
          {required && <RequiredMark />}
        </label>
      )}
      {children}
      {hint && !error && <p className="mt-1.5 font-body text-xs leading-4 text-ink-muted">{hint}</p>}
      {error && <p className="mt-1.5 font-body text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function Input({ label, hint, error, required, className = "", type, step, ...props }) {
  // HTML number inputs default to step=1 (integers only). Allow decimals unless overridden.
  const resolvedStep = type === "number" ? (step ?? "any") : step;
  return (
    <FieldWrapper label={label} hint={hint} error={error} required={required} className={className}>
      <input className={inputClass} required={required} type={type} step={resolvedStep} {...props} />
    </FieldWrapper>
  );
}

export function Textarea({ label, hint, error, required, className = "", rows = 3, ...props }) {
  return (
    <FieldWrapper label={label} hint={hint} error={error} required={required} className={className}>
      <textarea className={`${boxClass} min-h-[5rem] resize-y`} rows={rows} required={required} {...props} />
    </FieldWrapper>
  );
}

export function Select({ label, hint, options = [], error, required, className = "", ...props }) {
  return (
    <FieldWrapper label={label} hint={hint} error={error} required={required} className={className}>
      <select className={inputClass} required={required} {...props}>
        {(options || []).map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}
