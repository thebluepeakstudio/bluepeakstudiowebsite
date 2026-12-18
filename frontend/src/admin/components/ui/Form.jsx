import Button from "./Button";
import { RequiredMark } from "./Input";

const fieldClass =
  "w-full rounded-full border border-outline-subtle bg-obsidian-card px-4 py-2.5 font-body text-body-sm text-ink-primary transition-colors duration-state-change focus:border-violet-accent focus:outline-none focus:ring-2 focus:ring-violet-glow disabled:cursor-not-allowed disabled:bg-obsidian-elevated disabled:text-ink-muted";

export function Form({ id, onSubmit, children, className = "", ...props }) {
  return (
    <form id={id} onSubmit={onSubmit} className={`space-y-6 ${className}`} {...props}>
      {children}
    </form>
  );
}

export function FormSection({ title, description, children, variant = "default", className = "" }) {
  const isMuted = variant === "muted";

  return (
    <section
      className={`rounded-card border border-outline-subtle p-4 sm:p-5 ${
        isMuted ? "bg-obsidian-elevated/50" : "bg-obsidian-elevated/20"
      } ${className}`}
    >
      {(title || description) && (
        <div className="mb-4 border-b border-outline-subtle pb-3">
          {title && (
            <h3 className="font-body text-body-md font-bold tracking-tight text-ink-primary">{title}</h3>
          )}
          {description && (
            <p className="mt-1 font-body text-body-sm leading-relaxed text-ink-muted">{description}</p>
          )}
        </div>
      )}
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function FormGrid({ cols = 2, children, className = "" }) {
  const layouts = {
    1: "grid grid-cols-1 items-start gap-4",
    2: "grid grid-cols-1 items-start gap-4 sm:grid-cols-2",
    3: "grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3",
  };

  return <div className={`${layouts[cols] || layouts[2]} ${className}`}>{children}</div>;
}

export function FormDivider() {
  return <hr className="border-outline-subtle" />;
}

export function FormFooter({
  onCancel,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  loading,
  submitForm,
  className = "",
  children,
}) {
  return (
    <div
      className={`-mx-4 border-t border-outline-subtle bg-obsidian-card px-4 py-4 sm:-mx-5 sm:px-5 ${className}`}
    >
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {children ?? (
          <>
            {onCancel && (
              <Button type="button" variant="ghost" onClick={onCancel}>
                {cancelLabel}
              </Button>
            )}
            <Button type="submit" form={submitForm || undefined} loading={loading}>
              {submitLabel}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export function FormCheckbox({ label, description, checked, onChange, children }) {
  return (
    <div className="space-y-4">
      <label className="flex cursor-pointer items-start gap-3 rounded-card border border-outline-subtle bg-obsidian-card p-3 transition-colors hover:bg-obsidian-elevated/50">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-outline-subtle text-violet-accent focus:ring-violet-glow"
        />
        <span className="min-w-0">
          <span className="block font-body text-body-sm font-medium text-ink-primary">{label}</span>
          {description && (
            <span className="mt-0.5 block font-body text-xs leading-relaxed text-ink-muted">{description}</span>
          )}
        </span>
      </label>
      {checked && children ? <div className="pl-1">{children}</div> : null}
    </div>
  );
}

export function FormFileInput({ label, required, accept, onChange, className = "", multiple, ...props }) {
  return (
    <div className={`flex min-w-0 flex-col ${className}`}>
      {label && (
        <label className="mb-1.5 block min-h-[1.25rem] font-body text-body-sm font-medium leading-5 text-ink-primary">
          {label}
          {required && <RequiredMark />}
        </label>
      )}
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={onChange}
        className="box-border h-[42px] w-full rounded-full border border-outline-subtle bg-obsidian-card px-3 py-0 font-body text-body-sm leading-[42px] text-ink-primary file:mr-3 file:h-8 file:rounded-full file:border-0 file:bg-obsidian-elevated file:px-3 file:text-xs file:font-medium file:text-ink-primary hover:file:bg-violet-glow"
        {...props}
      />
    </div>
  );
}
