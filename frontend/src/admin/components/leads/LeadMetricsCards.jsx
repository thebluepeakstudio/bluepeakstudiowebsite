import { StatCard } from "../ui/Card";
import { formatCurrency } from "../../utils/formatCurrency";

export default function LeadMetricsCards({ metrics }) {
  if (!metrics) return null;
  return (
    <div className="grid grid-cols-2 gap-gutter-sm sm:grid-cols-3 lg:grid-cols-7 lg:gap-gutter-md">
      <StatCard compact title="Total Leads" value={metrics.totalLeads} />
      <StatCard compact title="New" value={metrics.newLeads} />
      <StatCard compact title="Contacted" value={metrics.contactedLeads ?? metrics.qualifiedLeads} />
      <StatCard compact title="Won" value={metrics.wonLeads} />
      <StatCard compact title="Lost" value={metrics.lostLeads} />
      <StatCard compact title="Conversion Rate" value={`${metrics.conversionRate}%`} />
      <StatCard compact title="Pipeline Value" value={formatCurrency(metrics.pipelineValue)} />
    </div>
  );
}
