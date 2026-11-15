import { Suspense } from "react";
import { Timeline } from "@/components/treasury/display";
import { Card, PageLoading } from "@/components/ui";
import { requireOrgAccess } from "@/lib/auth";
import { getTimeline } from "@/lib/treasury/queries";

async function Activity({ params }: PageProps<"/m/[org]/activity">) {
  const { org: slug } = await params;
  const { org } = await requireOrgAccess(slug, "member");
  const items = await getTimeline(org);
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Activity</h2>
        <p className="text-sm text-gray-600">
          <span className="inline-flex items-center gap-1 text-green-800">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-3.5" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 0 0-5.656 0l-4 4a4 4 0 1 0 5.656 5.656l1.102-1.101m-.758-4.899a4 4 0 0 0 5.656 0l4-4a4 4 0 0 0-5.656-5.656l-1.1 1.1" />
            </svg>
            Verified on-chain
          </span>{" "}
          items come straight from the blockchain and can&apos;t be edited.{" "}
          <span className="text-gray-500">Recorded by app</span> items are kept by HeronKaban.
        </p>
      </div>
      <Card>
        <Timeline items={items} />
      </Card>
    </section>
  );
}

export default function MemberActivityPage(props: PageProps<"/m/[org]/activity">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <Activity {...props} />
    </Suspense>
  );
}
