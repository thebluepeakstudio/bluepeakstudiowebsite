import { Menu, LogOut, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import { adminPath, adminHome, adminLogin, getAdminPathSegments } from "../../utils/adminPaths";

const breadcrumbMeta = {
  dashboard: { group: "Overview", href: adminHome() },
  leads: { group: "CRM & Sales", href: adminPath("leads") },
  clients: { group: "CRM & Sales", href: adminPath("clients") },
  projects: { group: "Operations", href: adminPath("projects") },
  freelancers: { group: "Operations", href: adminPath("freelancers") },
  blog: { group: "Content", href: adminPath("blog") },
  expenses: { group: "Finance", href: adminPath("expenses") },
  pl: { group: "Finance", href: adminPath("pl") },
};

function getBreadcrumb(pathname) {
  const segments = getAdminPathSegments(pathname);
  const root = segments[0] || "dashboard";
  const meta = breadcrumbMeta[root] || { group: "Admin", href: adminHome() };
  return { ...meta, root };
}

export default function Topbar({ onMenuClick, title, pathname }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const crumb = getBreadcrumb(pathname);

  const handleLogout = () => {
    logout();
    navigate(adminLogin());
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="admin-topbar sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between gap-gutter-md border-b border-outline-subtle bg-obsidian-card px-gutter-md md:px-gutter-xl">
      <div className="flex min-w-0 items-center gap-gutter-md">
        <button
          type="button"
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline-subtle bg-obsidian-elevated text-ink-primary lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <div className="flex min-w-0 flex-col">
          <nav
            className="flex items-center gap-gutter-xs font-body text-body-sm text-ink-muted"
            aria-label="Breadcrumb"
          >
            <Link to={crumb.href} className="transition-colors hover:text-violet-accent">
              {crumb.group}
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="font-medium text-violet-accent">{title}</span>
          </nav>
          <h1 className="truncate font-body text-body-lg font-bold leading-tight text-ink-primary">{title}</h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-gutter-md">
        <span className="hidden font-body text-body-sm text-ink-muted sm:inline">{today}</span>

        <ThemeToggle />

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-gutter-xs rounded-full border border-outline-subtle px-gutter-md py-2 font-body text-body-sm font-medium text-ink-primary transition-colors duration-state-change hover:border-violet-accent"
        >
          <LogOut size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
