"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/components/ui";

export type Tab = { href: string; label: string; icon: string; badge?: number };

// ─── SVG icons for member nav ─────────────────────────────────────────────────
function MemberIcon({ icon, active }: { icon: string; active: boolean }) {
  const cls = cx("size-5 shrink-0", active ? "text-[#111c4e]" : "text-gray-400");
  switch (icon) {
    case "📊":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={cls} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
        </svg>
      );
    case "⏳":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={cls} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      );
    case "🧾":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={cls} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z" />
        </svg>
      );
    case "💳":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={cls} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
        </svg>
      );
    case "🕘":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={cls} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h7.5M8.25 9.75h7.5M8.25 12.75h7.5M8.25 15.75h4.5m-4.5 3h2.25M3.75 3h16.5a.75.75 0 0 1 .75.75v15a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75v-15A.75.75 0 0 1 3.75 3Z" />
        </svg>
      );
    // Analytics
    case "📈":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={cls} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className={cls} aria-hidden>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

/**
 * Member portal navigation:
 * - Desktop (md+): fixed left sidebar, white background
 * - Mobile: fixed bottom tab bar with SVG icons
 */
export function MemberTabs({ tabs }: { tabs: Tab[] }) {
  const pathname = usePathname();
  const active = (href: string) =>
    href.split("/").length <= 3 ? pathname === href : pathname.startsWith(href);

  return (
    <>
      {/* ── Desktop left sidebar ────────────────────────────────────────── */}
      <aside
        className="fixed left-0 top-14 hidden h-[calc(100dvh-3.5rem)] w-64 overflow-y-auto border-r border-gray-200 bg-white md:block"
        aria-label="Org sections"
      >
        <nav className="px-2 py-4">
          <ul className="space-y-0.5">
            {tabs.map((t) => {
              const isActive = active(t.href);
              return (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cx(
                      "flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                      isActive
                        ? "border-l-4 border-[#111c4e] bg-[#c0d5f0]/30 pl-2 font-semibold text-[#111c4e]"
                        : "border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:text-[#111c4e]",
                    )}
                  >
                    <MemberIcon icon={t.icon} active={isActive} />
                    <span className="flex-1 truncate">{t.label}</span>
                    {!!t.badge && (
                      <span className="rounded-full bg-[#fef760] px-2 py-0.5 text-[10px] font-black text-[#aca404]">
                        {t.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* ── Mobile bottom tab bar ───────────────────────────────────────── */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        aria-label="Org sections"
      >
        <ul
          className="grid"
          style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
        >
          {tabs.map((t) => {
            const isActive = active(t.href);
            return (
              <li key={t.href}>
                <Link
                  href={t.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cx(
                    "relative flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors",
                    isActive ? "text-[#111c4e]" : "text-gray-500",
                  )}
                >
                  {isActive && (
                    <span className="absolute top-0 inset-x-2 h-0.5 rounded-b-full bg-[#111c4e]" aria-hidden />
                  )}
                  <MemberIcon icon={t.icon} active={isActive} />
                  <span>{t.label}</span>
                  {!!t.badge && (
                    <span
                      className="absolute top-2 right-[calc(50%-1.5rem)] size-2 rounded-full bg-[#f5ec3a]"
                      aria-label={`${t.badge} new`}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
