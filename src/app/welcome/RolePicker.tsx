"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * The two-card role picker, shown as a modal over a dimmed + blurred app backdrop.
 * The choice is the student's intent for this step, not a permanent account type:
 * roles are per org, so the same student can be a member of one org and an officer of another.
 */
export function RolePicker({ canClose, closeHref }: { canClose: boolean; closeHref: string }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const first = dialogRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && canClose) router.push(closeHref);
      if (e.key !== "Tab" || !dialogRef.current) return;
      // Simple focus trap.
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("a,button"));
      const [firstEl, lastEl] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canClose, closeHref, router]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm">
      <div className="flex min-h-full items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-title"
          className="relative w-full max-w-3xl rounded-2xl bg-white p-5 shadow-2xl sm:p-8"
        >
          {canClose && (
            <Link
              href={closeHref}
              aria-label="Close"
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-full text-gray-500 hover:bg-gray-100"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </Link>
          )}
          <h1 id="role-title" className="pr-8 text-xl font-bold text-gray-900 sm:text-center sm:text-2xl">
            How will you use HeronKaban?
          </h1>
          <p className="mt-1 text-sm text-gray-600 sm:text-center">
            You can be a member of one org and an officer of another. Pick what you want to do now.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Card
              href="/welcome/member"
              title="Student Member"
              tag="Read-only + pay dues"
              body="I joined an organization and want to see where our funds go."
              points={["See the balance, money in and money out", "See receipts, AI notes and who approved", "See officers' pending requests"]}
              icon="member"
            />
            <Card
              href="/welcome/officer"
              title="Student Officer"
              tag="Officer console"
              body="I help run an organization's funds, or I'm starting a new org."
              points={["Create a new org (you become President)", "Or ask to join an org as officer / committee", "File, review and approve expenses"]}
              icon="officer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Card(props: { href: string; title: string; tag: string; body: string; points: string[]; icon: string }) {
  return (
    <Link
      href={props.href}
      className="group flex flex-col rounded-xl border-2 border-gray-200 p-5 transition hover:border-[#111c4e] hover:bg-[#c0d5f0]/20 focus-visible:border-[#111c4e] focus-visible:outline-none"
    >
      <span className="grid size-11 place-items-center rounded-xl bg-[#111c4e]" aria-hidden>
        {props.icon === "member" ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="#f5ec3a" strokeWidth={1.75} className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="#f5ec3a" strokeWidth={1.75} className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75" />
          </svg>
        )}
      </span>
      <span className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-lg font-bold text-[#111c4e]">{props.title}</span>
        <span className="rounded-full bg-[#fef760] px-2 py-0.5 text-xs font-medium text-[#aca404]">{props.tag}</span>
      </span>
      <span className="mt-1 text-sm text-gray-600">{props.body}</span>
      <ul className="mt-3 space-y-1.5 text-sm text-gray-600">
        {props.points.map((p) => (
          <li key={p} className="flex gap-2">
            <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 size-4 shrink-0 text-[#111c4e]" aria-hidden>
              <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
            </svg>
            {p}
          </li>
        ))}
      </ul>
      <span className="mt-4 text-sm font-bold text-[#111c4e] group-hover:underline">Continue →</span>
    </Link>
  );
}
