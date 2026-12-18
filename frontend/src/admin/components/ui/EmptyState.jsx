export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-outline-subtle bg-obsidian-elevated/30 py-16 text-center">
      {Icon && <Icon size={48} className="mb-4 text-ink-muted opacity-50" />}
      <h3 className="font-body text-body-lg font-semibold text-ink-primary">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm font-body text-body-sm text-ink-muted">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
