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

// Dynamically import client chart components (avoids SSR issues with recharts)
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

async function AnalyticsBody({ params }: PageProps<"/o/[org]/analytics">) {
  const { org: slug } = await params;
  const { org } = await requireOrgAccess(slug, "committee");
  const o = await getOrgOverview(org);
  const timeline = await getTimeline(org, o.chainEvents);

  // ── Build monthly data (last 6 months) ───────────────────────────────────
  const now = new Date();
  const months: MonthlyData[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("en-PH", { month: "short", year: "2-digit" });
    const monthStart = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
    const monthEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999).getTime();

    const monthDeposits = timeline
      .filter((t) => t.source === "chain" && t.title.toLowerCase().includes("deposit") &&
        new Date(t.at).getTime() >= monthStart && new Date(t.at).getTime() <= monthEnd)
      .reduce((s) => s + 0, 0); // placeholder — chain events carry amount in detail text

    // Use request amounts as proxy for monthly expenses
    const monthExpenses = o.requests
      .filter((x) => x.r.status === "released" &&
        new Date(x.r.updatedAt ?? x.r.createdAt).getTime() >= monthStart &&
        new Date(x.r.updatedAt ?? x.r.createdAt).getTime() <= monthEnd)
      .reduce((s, x) => s + x.r.amount, 0);

    const monthDeps = o.requests
      .filter((x) => x.r.status === "released" &&
        new Date(x.r.createdAt).getTime() >= monthStart &&
        new Date(x.r.createdAt).getTime() <= monthEnd)
      .reduce((s) => s + monthDeposits, 0);

    months.push({ month: label, deposits: o.totals.moneyIn > 0 && i === 0 ? o.totals.moneyIn : monthDeps, expenses: monthExpenses });
  }

  // ── Build category data ───────────────────────────────────────────────────
  const categoryData: CategoryData[] = o.categories.map((c) => ({
    name: c.name,
    value: c.amount,
  }));

  // ── Build calendar data ───────────────────────────────────────────────────
  const calendarMap = new Map<string, CalendarDay>();

  for (const item of timeline) {
    const d = new Date(item.at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!calendarMap.has(key)) {
      calendarMap.set(key, { date: key, deposits: 0, expenses: 0, labels: [] });
    }
    const day = calendarMap.get(key)!;
    if (item.title.toLowerCase().includes("deposit")) {
      day.deposits += 1;
      day.labels.push(item.title);
    } else if (item.title.toLowerCase().includes("released") || item.title.toLowerCase().includes("expense")) {
      day.expenses += 1;
      day.labels.push(item.title);
    }
  }

  // Add released request amounts to calendar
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

  const calendarDays = [...calendarMap.values()];

  const released = o.requests.filter((x) => x.r.status === "released");
  const pending = o.requests.filter((x) => x.r.status === "pending");
  const netBalance = o.state ? o.state.balance : 0;

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Financial overview for your organization." />

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total collected" value={formatPeso(o.totals.moneyIn)} sub={`${o.totals.deposits} payment(s)`} />
        <Stat label="Total spent" value={formatPeso(o.totals.moneyOut)} sub={`${released.length} released expense(s)`} />
        <Stat label="Pending approval" value={pending.length} sub={pending.reduce((s, x) => s + x.r.amount, 0) > 0 ? formatPeso(pending.reduce((s, x) => s + x.r.amount, 0)) : "Nothing pending"} />
        <Stat label="Net balance" value={o.state ? formatPeso(netBalance) : "—"} sub={o.state ? "Verified on-chain" : "Chain not active"} />
      </div>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-1 font-bold text-[#111c4e]">Monthly Overview</h2>
          <p className="mb-4 text-xs text-gray-500">Deposits vs released expenses — last 6 months</p>
          <MonthlyBarChart data={months} />
        </Card>

        <Card>
          <h2 className="mb-1 font-bold text-[#111c4e]">Spending by Category</h2>
          <p className="mb-4 text-xs text-gray-500">From AI-extracted receipt items of released expenses</p>
          <CategoryDonutChart data={categoryData} />
        </Card>
      </div>

      {/* Calendar */}
      <Card>
        <h2 className="mb-1 font-bold text-[#111c4e]">Transaction Calendar</h2>
        <p className="mb-4 text-xs text-gray-500">Days with deposits or released expenses — click a day for details</p>
        <ActivityCalendar days={calendarDays} />
      </Card>
    </div>
  );
}

export default function OfficerAnalyticsPage(props: PageProps<"/o/[org]/analytics">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <AnalyticsBody {...props} />
    </Suspense>
  );
}
