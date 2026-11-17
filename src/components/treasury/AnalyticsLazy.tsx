"use client";

// `ssr: false` is only allowed with next/dynamic inside a Client Component,
// so the lazy chart imports live here and the (server) analytics pages import
// these wrappers instead of calling dynamic() themselves.
import dynamic from "next/dynamic";

const loading = (label: string) =>
  function Loading() {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-gray-400">
        {label}
      </div>
    );
  };

export const MonthlyBarChart = dynamic(
  () => import("@/components/treasury/AnalyticsCharts").then((m) => m.MonthlyBarChart),
  { ssr: false, loading: loading("Loading chart…") },
);

export const CategoryDonutChart = dynamic(
  () => import("@/components/treasury/AnalyticsCharts").then((m) => m.CategoryDonutChart),
  { ssr: false, loading: loading("Loading chart…") },
);

export const ActivityCalendar = dynamic(
  () => import("@/components/treasury/ActivityCalendar").then((m) => m.ActivityCalendar),
  { ssr: false, loading: loading("Loading calendar…") },
);
