export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  loading,
  ...props
}) {
  const variants = {
    primary:
      "bg-pill-surface text-pill-ink hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-accent",
    secondary:
      "border border-outline-subtle bg-obsidian-card text-ink-primary hover:border-violet-accent",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "text-ink-muted hover:bg-obsidian-elevated hover:text-ink-primary",
  };
  const sizes = {
    sm: "px-gutter-md py-1.5 text-body-sm",
    md: "px-gutter-lg py-2.5 text-body-sm",
    lg: "px-gutter-xl py-3 text-body-md",
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-gutter-xs rounded-full font-body font-semibold transition-transform duration-state-change disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : null}
      {children}
    </button>
  );
}
