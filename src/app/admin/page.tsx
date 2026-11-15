import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppHeader } from "@/components/AppHeader";
import { VerifyButton } from "@/components/treasury/admin-widgets";
import { when } from "@/components/treasury/display";
import { Badge, Card, EmptyState, PageLoading } from "@/components/ui";
import { requireViewer } from "@/lib/auth";
import { listOrgDirectory } from "@/lib/orgs/queries";
import { getDb } from "@/db";
import { orgs } from "@/db/schema";

export const metadata = { title: "Admin · HeronKaban" };

async function Admin() {
  const viewer = await requireViewer();
  if (!viewer.isPlatformAdmin) redirect("/auth/continue");

  const [dir, rows] = await Promise.all([
    listOrgDirectory(),
    getDb().select({ id: orgs.id, createdAt: orgs.createdAt }).from(orgs),
  ]);
  const created = new Map(rows.map((r) => [r.id, r.createdAt]));

  const totalOrgs = dir.length;
  const verifiedOrgs = dir.filter((o) => o.status === "verified").length;
  const pendingOrgs = totalOrgs - verifiedOrgs;

  return (
    <>
      <AppHeader viewer={viewer} />

      {/* Page header band */}
      <div className="bg-[#111c4e] px-4 py-6 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-white">Admin Dashboard</h1>
              <p className="mt-0.5 text-sm text-white/60">
                Verify student organizations before they go live.
              </p>
            </div>
            <span className="rounded-full bg-[#f5ec3a] px-3 py-1 text-xs font-black text-[#111c4e]">
              Platform Admin
            </span>
          </div>

          {/* Stats row */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { label: "Total orgs", value: totalOrgs },
              { label: "Verified", value: verifiedOrgs },
              { label: "Pending verification", value: pendingOrgs },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{s.label}</p>
                <p className="mt-1 text-2xl font-black text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Org table */}
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8">
        <h2 className="mb-4 font-bold text-[#111c4e]">Organizations</h2>

        {dir.length === 0 ? (
          <EmptyState title="No organizations yet." />
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-[#111c4e]">
                  <tr>
                    {["Organization", "College", "Members", "Created", "Status", "Action"].map((h) => (
                      <th key={h} className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white/70">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {dir.map((o) => (
                    <tr key={o.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#111c4e]">{o.name}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{o.college ?? "—"}</td>
                      <td className="px-5 py-4 text-gray-600">{o.members}</td>
                      <td className="px-5 py-4 text-gray-500 whitespace-nowrap">
                        {when(created.get(o.id)!)}
                      </td>
                      <td className="px-5 py-4">
                        {o.status === "verified" ? (
                          <Badge tone="green">Verified</Badge>
                        ) : (
                          <Badge tone="amber">Unverified</Badge>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <VerifyButton orgId={o.id} verified={o.status === "verified"} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="space-y-3 md:hidden">
              {dir.map((o) => (
                <li key={o.id}>
                  <Card className="!p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-[#111c4e]">{o.name}</p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {o.college ?? "—"} · {o.members} member(s) · {when(created.get(o.id)!)}
                        </p>
                      </div>
                      {o.status === "verified" ? (
                        <Badge tone="green">Verified</Badge>
                      ) : (
                        <Badge tone="amber">Unverified</Badge>
                      )}
                    </div>
                    <div className="mt-3">
                      <VerifyButton orgId={o.id} verified={o.status === "verified"} />
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </>
  );
}

export default function AdminPage() {
  return (
    <div className="min-h-dvh bg-gray-50">
      <Suspense fallback={<PageLoading />}>
        <Admin />
      </Suspense>
    </div>
  );
}
