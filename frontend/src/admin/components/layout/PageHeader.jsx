import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHeader({ title, description, action, className = "" }) {
  return (
    <div
      className={`admin-page-header flex flex-col gap-gutter-md sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="flex min-w-0 flex-col gap-gutter-xs">
        {title && (
          <h2 className="font-body text-display-lg-mobile font-bold text-ink-primary">{title}</h2>
        )}
        {description && (
          <p className="max-w-2xl font-body text-body-md text-ink-secondary">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0 self-start sm:self-auto">{action}</div>}
    </div>
  );
}

export function PageSection({ title, description, action, children, className = "" }) {
  return (
    <section className={`admin-page-section space-y-4 ${className}`}>
      {(title || action) && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {title && (
              <h3 className="font-body text-body-lg font-bold text-ink-primary">{title}</h3>
            )}
            {description && (
              <p className="mt-0.5 font-body text-body-sm text-ink-secondary">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function PageToolbar({ children, className = "" }) {
  return <div className={`admin-toolbar ${className}`}>{children}</div>;
}

export function LinkAction({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex shrink-0 items-center gap-gutter-xs font-body text-body-sm font-semibold text-violet-accent hover:underline"
    >
      {children}
      <ChevronRight size={16} aria-hidden="true" />
    </Link>
  );
}
