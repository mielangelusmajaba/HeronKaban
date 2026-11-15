import dynamic from "next/dynamic";
import { Suspense } from "react";
import { PageHeader } from "@/components/treasury/PageHeader";
import { Card, PageLoading, Stat } from "@/components/ui";
import { requireOrgAccess } from "@/lib/auth";
import { formatPeso } from "@/lib/chain/money";
import { getOrgOverview, getTimeline } from "@/lib/treasury/queries";
import type { MonthlyData, CategoryData } from "@/components/treasury/AnalyticsCharts";
import type { CalendarDay } from "@/components/treasury/ActivityCalendar";

export const metadata = { title: "Analytics · HeronKaban" };

const MonthlyBarChart = dynamic(
  () => import("@/components/treasury/AnalyticsCharts").then((m) => m.MonthlyBarChart),
  { ssr: false, loading: () => <div className="flex h-64 items-center justify-center text-sm text-gray-400">Loading chart…</div> },
);

const CategoryDonutChart = dynamic(
  () => import("@/components/treasury/AnalyticsCharts").then((m) => m.CategoryDonutChart),
  { ssr: false, loading: () => <div className="flex h-64 items-center justify-center text-sm text-gray-400">Loading chart…</div> },
);

const ActivityCalendar = dynamic(
  () => import("@/components/treasury/ActivityCalendar").then((m) => m.ActivityCalendar),
  { ssr: false, loading: () => <div className="flex h-64 items-center justify-center text-sm text-gray-400">Loading calendar…</div> },
);

async function AnalyticsBody({ params }: PageProps<"/m/[org]/analytics">) {
  const { org: slug } = await params;
  const { org } = await requireOrgAccess(slug, "member");
  const o = await getOrgOverview(org);
  const timeline = await getTimeline(org, o.chainEvents);

  // Monthly data (last 6 months)
  const now = new Date();
  const months: MonthlyData[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("en-PH", { month: "short", year: "2-digit" });
    const monthStart = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
    const monthEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999).getTime();

    const monthExpenses = o.requests
      .filter((x) => x.r.status === "released" &&
        new Date(x.r.updatedAt ?? x.r.createdAt).getTime() >= monthStart &&
        new Date(x.r.updatedAt ?? x.r.createdAt).getTime() <= monthEnd)
      .reduce((s, x) => s + x.r.amount, 0);

    months.push({ month: label, deposits: i === 0 ? o.totals.moneyIn : 0, expenses: monthExpenses });
  }

  const categoryData: CategoryData[] = o.categories.map((c) => ({
    name: c.name,
    value: c.amount,
  }));

  // Calendar
  const calendarMap = new Map<string, CalendarDay>();
  for (const { r } of o.requests.filter((x) => x.r.status === "released")) {
    const updated = r.updatedAt ?? r.createdAt;
    const d = new Date(updated);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!calendarMap.has(key)) {
      calendarMap.set(key, { date: key, deposits: 0, expenses: 0, labels: [] });
    }
    const day = calendarMap.get(key)!;
    day.expenses += r.amount;
    if (!day.labels.some((l) => l.includes(r.purpose))) {
      day.labels.push(r.purpose);
    }
  }

  for (const item of timeline) {
    if (!item.title.toLowerCase().includes("deposit")) continue;
    const d = new Date(item.at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!calendarMap.has(key)) {
      calendarMap.set(key, { date: key, deposits: 0, expenses: 0, labels: [] });
    }
    const day = calendarMap.get(key)!;
    day.deposits += 1;
    day.labels.push(item.title);
  }

  const calendarDays = [...calendarMap.values()];
  const released = o.requests.filter((x) => x.r.status === "released");

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Transparency overview for your organization." />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total collected" value={formatPeso(o.totals.moneyIn)} sub={`${o.totals.deposits} payment(s)`} />
        <Stat label="Total spent" value={formatPeso(o.totals.moneyOut)} sub={`${released.length} released expense(s)`} />
        <Stat
          label="Pending approval"
          value={o.requests.filter((x) => x.r.status === "pending").length}
        />
        <Stat label="Balance" value={o.state ? formatPeso(o.state.balance) : "—"} sub={o.state ? "Verified on-chain" : "Chain not active"} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-1 font-bold text-[#111c4e]">Monthly Overview</h2>
          <p className="mb-4 text-xs text-gray-500">Last 6 months</p>
          <MonthlyBarChart data={months} />
        </Card>
        <Card>
          <h2 className="mb-1 font-bold text-[#111c4e]">Spending by Category</h2>
          <p className="mb-4 text-xs text-gray-500">Released expenses only</p>
          <CategoryDonutChart data={categoryData} />
        </Card>
      </div>

      <Card>
        <h2 className="mb-1 font-bold text-[#111c4e]">Transaction Calendar</h2>
        <p className="mb-4 text-xs text-gray-500">Click a day to see what happened</p>
        <ActivityCalendar days={calendarDays} />
      </Card>
    </div>
  );
}

export default function MemberAnalyticsPage(props: PageProps<"/m/[org]/analytics">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <AnalyticsBody {...props} />
    </Suspense>
  );
}
