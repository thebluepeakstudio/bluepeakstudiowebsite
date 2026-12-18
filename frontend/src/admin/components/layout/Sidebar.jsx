import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Receipt,
  Users,
  TrendingUp,
  Building2,
  Target,
  X,
  Newspaper,
  ExternalLink,
} from "lucide-react";
import { adminPath, adminHome, PUBLIC_SITE_URL } from "../../utils/adminPaths";

const navGroups = [
  {
    title: null,
    items: [{ to: adminHome(), icon: LayoutDashboard, label: "Dashboard", end: true }],
  },
  {
    title: "CRM & Sales",
    items: [
      { to: adminPath("leads"), icon: Target, label: "Leads" },
      { to: adminPath("clients"), icon: Building2, label: "Clients" },
    ],
  },
  {
    title: "Operations",
    items: [
      { to: adminPath("projects"), icon: FolderKanban, label: "Projects" },
      { to: adminPath("freelancers"), icon: Users, label: "Freelancers" },
    ],
  },
  {
    title: "Content",
    items: [{ to: adminPath("blog"), icon: Newspaper, label: "Blog" }],
  },
  {
    title: "Finance",
    items: [
      { to: adminPath("expenses"), icon: Receipt, label: "Expenses" },
      { to: adminPath("pl"), icon: TrendingUp, label: "P&L" },
    ],
  },
];

function BrandMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bp-admin-side" x1="8" y1="56" x2="54" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D2B8C" />
          <stop offset="100%" stopColor="#1DB6F2" />
        </linearGradient>
      </defs>
      <path
        d="M12 52C12 40 22 30 34 26C41 23.5 44 19 42 14C39 10 30 10 20 12V24C26 20 33 19 35 22C36.5 24 31 28 24 33C17 38 12 45 12 52Z"
        fill="url(#bp-admin-side)"
      />
      <path
        d="M16 52H36C44 52 49 46 49 39C49 34 45 30 39 29L33 34C38 35 41 37 41 40C41 43 38 45 33 45H22L16 52Z"
        fill="url(#bp-admin-side)"
      />
      <rect x="44" y="12" width="6" height="6" rx="1.2" fill="#1DB6F2" />
      <rect x="52" y="16" width="5" height="5" rx="1" fill="#1DB6F2" />
      <rect x="47" y="21" width="5" height="5" rx="1" fill="#1DB6F2" />
    </svg>
  );
}

function NavItem({ to, icon: Icon, label, end, onClose }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClose}
      className={({ isActive }) =>
        `flex items-center gap-gutter-sm rounded-full px-gutter-md py-2.5 font-body text-body-sm transition-colors duration-state-change ${
          isActive
            ? "bg-pill-surface font-semibold text-pill-ink"
            : "font-medium text-ink-secondary hover:bg-obsidian-elevated hover:text-ink-primary"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon size={18} strokeWidth={isActive ? 2.25 : 2} aria-hidden="true" />
          <span className="truncate">{label}</span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-ink-primary/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`admin-sidebar fixed left-0 top-0 z-50 flex h-screen w-64 flex-col justify-between border-r border-outline-subtle bg-obsidian-card transition-transform duration-300 ease-out lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col gap-gutter-lg p-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="inline-flex min-w-0 items-center gap-gutter-sm">
              <BrandMark />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate font-body text-body-lg font-bold text-violet-accent">BluePeak</span>
                <span className="font-body text-body-sm font-medium text-ink-muted">Admin</span>
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-obsidian-elevated text-ink-primary lg:hidden"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav aria-label="Admin navigation" className="flex flex-col gap-gutter-lg">
            {navGroups.map((group) => (
              <div key={group.title || "overview"} className="flex flex-col gap-gutter-xs">
                {group.title ? (
                  <span className="px-gutter-md font-body text-body-sm font-semibold text-ink-muted">
                    {group.title}
                  </span>
                ) : null}
                {group.items.map((item) => (
                  <NavItem key={item.to} {...item} onClose={onClose} />
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="border-t border-outline-subtle p-gutter-lg">
          <a
            href={PUBLIC_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-full px-gutter-md py-2 font-body text-body-sm font-medium text-ink-secondary transition-colors duration-state-change hover:bg-obsidian-elevated hover:text-ink-primary"
          >
            <span>View website</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </aside>
    </>
  );
}
