import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  FolderKanban,
  Clock,
  IndianRupee,
  TrendingUp,
  ArrowRight,
  Plus,
} from "lucide-react";
import { getDashboard } from "../api/analytics.api";
import { adminQueryKeys } from "../queryKeys";
import PageHeader, { LinkAction } from "../components/layout/PageHeader";
import { StatCard } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import ServicesPillList from "../components/projects/ServicesPillList";
import { CardSkeleton } from "../components/ui/Skeleton";
import { formatCurrency, formatDate } from "../utils/formatCurrency";
import { getProjectLabel, normalizePaymentStatus } from "../utils/constants";
import { adminPath } from "../utils/adminPaths";

function AlertPanel({ title, empty, items, onItemClick, renderTitle, renderBody, renderMeta, renderAction }) {
  if (!items?.length) {
    return (
      <div className="flex h-full flex-col justify-between gap-gutter-md p-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-body text-body-sm font-medium text-brand-cyan">{title}</span>
          <p className="font-body text-body-sm text-ink-muted">{empty}</p>
        </div>
      </div>
    );
  }

  const item = items[0];
  const rest = items.length - 1;

  return (
    <div className="flex h-full flex-col justify-between gap-gutter-md p-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm font-medium text-brand-cyan">{title}</span>
          <span className="font-body text-body-sm text-ink-muted">
            {rest > 0 ? `+${rest} more` : renderMeta?.(item)}
          </span>
        </div>
        <h4 className="font-body text-body-lg font-semibold text-ink-primary">{renderTitle(item)}</h4>
        {renderBody?.(item) ? (
          <p className="text-pretty font-body text-body-sm text-ink-secondary">{renderBody(item)}</p>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
        <span className="font-body text-body-sm text-ink-muted">
          {rest > 0 ? `${items.length} items need attention` : renderMeta?.(item)}
        </span>
        <button
          type="button"
          onClick={() => onItemClick(item)}
          className="inline-flex items-center gap-gutter-xs rounded-full bg-pill-surface px-gutter-md py-2 font-body text-body-sm font-semibold text-pill-ink"
        >
          <span>{renderAction}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();

  const { data, isLoading: loading } = useQuery({
    queryKey: adminQueryKeys.dashboard(),
    queryFn: async () => {
      const dashRes = await getDashboard();
      return dashRes.data.data;
    },
    staleTime: 0,
    refetchOnMount: "always",
  });

  const cards = data?.cards || {};
  const alerts = data?.alerts || {};
  const followUpsToday = alerts.followUpsToday || [];
  const paymentsDue = alerts.paymentsDue || [];
  const followUpCount = followUpsToday.length;
  const hasAlerts = followUpCount > 0 || paymentsDue.length > 0;
  const latestProjects = data?.latestProjects || [];

  return (
    <div className="flex flex-col gap-gutter-lg">
      <PageHeader
        title="Dashboard"
        description="A quick snapshot of projects, pipeline, and studio finances."
        action={
          <button
            type="button"
            onClick={() => navigate(adminPath("projects"))}
            className="inline-flex items-center gap-gutter-xs self-start rounded-full bg-pill-surface px-gutter-lg py-2.5 font-body text-body-sm font-semibold text-pill-ink transition-transform duration-state-change hover:scale-[1.02] sm:self-auto"
          >
            <Plus size={18} aria-hidden="true" />
            <span>New project</span>
          </button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <section aria-label="Key studio metrics" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Active projects"
            value={cards.activeProjects ?? 0}
            icon={FolderKanban}
          />
          <StatCard
            title="Outstanding"
            value={formatCurrency(cards.clientOutstanding ?? cards.pendingPayments)}
            icon={Clock}
          />
          <StatCard
            title="Received this month"
            value={formatCurrency(cards.paymentsReceivedThisMonth ?? 0)}
            icon={IndianRupee}
          />
          <StatCard
            title="Net profit"
            value={formatCurrency(cards.netProfit)}
            icon={TrendingUp}
          />
        </section>
      )}

      <section
        aria-label="Needs attention"
        className="overflow-hidden rounded-card border border-outline-subtle bg-obsidian-card"
      >
        <div className="flex items-center justify-between gap-gutter-md p-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-body text-body-lg font-bold text-ink-primary">Needs attention</h3>
            <p className="font-body text-body-sm text-ink-secondary">
              {hasAlerts
                ? `${followUpCount} follow-up${followUpCount === 1 ? "" : "s"} · ${paymentsDue.length} payment${paymentsDue.length === 1 ? "" : "s"} due`
                : "Nothing urgent right now"}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-gutter-xs rounded-full bg-violet-glow px-gutter-md py-1 font-body text-body-sm font-medium text-violet-accent">
            Today
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-outline-subtle border-t border-outline-subtle md:grid-cols-2 md:divide-x md:divide-y-0">
          {loading ? (
            <>
              <div className="h-40 animate-pulse bg-obsidian-elevated/50" />
              <div className="h-40 animate-pulse bg-obsidian-elevated/50" />
            </>
          ) : (
            <>
              <AlertPanel
                title="Lead follow-up"
                empty="No lead follow-ups scheduled for today."
                items={followUpsToday}
                onItemClick={(item) => navigate(adminPath("leads", item._id))}
                renderTitle={(item) => item.fullName || "—"}
                renderBody={(item) =>
                  [item.companyName, item.reminderNotes].filter(Boolean).join(" · ") || null
                }
                renderMeta={(item) => formatDate(item.nextFollowUpDate)}
                renderAction="Review lead"
              />
              <AlertPanel
                title="Recurring payments due"
                empty="No recurring payments due for collection."
                items={paymentsDue}
                onItemClick={(item) =>
                  item.serviceId && navigate(adminPath("projects", item.serviceId))
                }
                renderTitle={(item) => item.clientName || "—"}
                renderBody={(item) =>
                  [item.businessName, item.projectName, formatCurrency(item.amountDue)]
                    .filter(Boolean)
                    .join(" · ") || null
                }
                renderMeta={(item) => formatDate(item.dueDate)}
                renderAction="Open project"
              />
            </>
          )}
        </div>
      </section>

      <section
        aria-label="Latest projects"
        className="overflow-hidden rounded-card border border-outline-subtle bg-obsidian-card"
      >
        <div className="flex items-center justify-between gap-gutter-md p-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-body text-body-lg font-bold text-ink-primary">Latest projects</h3>
            <p className="font-body text-body-sm text-ink-secondary">
              Recently added and active studio engagements.
            </p>
          </div>
          <LinkAction to={adminPath("projects")}>View all</LinkAction>
        </div>

        <div className="divide-y divide-outline-subtle border-t border-outline-subtle">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse bg-obsidian-elevated/40" />
            ))
          ) : latestProjects.length === 0 ? (
            <p className="p-gutter-lg font-body text-body-sm text-ink-muted">No projects yet</p>
          ) : (
            latestProjects.map((project) => (
              <button
                key={project._id}
                type="button"
                onClick={() => navigate(adminPath("projects", project._id))}
                className="grid w-full grid-cols-1 items-center gap-gutter-sm px-gutter-lg py-gutter-md text-left transition-colors hover:bg-violet-glow/30 md:grid-cols-12"
              >
                <div className="flex flex-col md:col-span-4">
                  <span className="font-body text-body-md font-semibold text-ink-primary">
                    {getProjectLabel(project)}
                  </span>
                  <span className="font-body text-body-sm text-ink-muted">
                    {project.clientName || "—"}
                  </span>
                </div>
                <div className="md:col-span-3">
                  <ServicesPillList
                    services={project.services}
                    servicesCount={project.servicesCount}
                  />
                </div>
                <div className="md:col-span-2">
                  <Badge status={project.overallStatus || project.workStatus} />
                </div>
                <div className="font-body text-body-sm text-ink-muted md:col-span-2">
                  <Badge status={normalizePaymentStatus(project.paymentStatus)} />
                </div>
                <div className="font-body text-body-sm font-semibold tabular-nums text-ink-primary md:col-span-1 md:text-right">
                  {project.totalAmount != null ? formatCurrency(project.totalAmount) : "—"}
                </div>
              </button>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
