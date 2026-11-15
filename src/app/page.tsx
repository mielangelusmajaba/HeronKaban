import Link from "next/link";
import { ButtonLink, Logo } from "@/components/ui";
import { HeronHero } from "@/components/HeronSVG";

// Static landing page (no session read — prerenders). UMak brand: navy #111c4e, yellow #f5ec3a.

const STEPS = [
  {
    title: "Members pay dues",
    body: "Dues go into the org's treasury, a shared account that no single officer controls.",
  },
  {
    title: "An officer files an expense",
    body: "They upload the receipt and explain what it was for — supplies, an event, any org spending.",
  },
  {
    title: "AI reads the receipt",
    body: "It reads the total, items and date. Plain rules compare them with the request and flag anything odd as 'Needs review.'",
  },
  {
    title: "Officers approve, funds release",
    body: "When enough different officers approve (e.g. 2 of 3), the treasury pays the officer back automatically.",
  },
];

const BENEFITS = [
  {
    who: "For members",
    points: [
      "See the balance, every peso in and out, and where it went",
      "Open any expense to see its receipt, the AI notes and who approved it",
      "See pending requests before money moves",
      "Your own payments stay private; others see totals only",
    ],
  },
  {
    who: "For officers & treasurers",
    points: [
      "Proof that you spent funds properly, with every step on record",
      "Less paperwork: receipts, approvals and liquidation in one place",
      "The AI catches typos, mismatched totals and duplicate receipts early",
      "No single person carries all the trust (or the blame)",
    ],
  },
  {
    who: "For the org & university",
    points: [
      "Records that can't be quietly edited after the fact",
      "Clear roles: President, officers, committee and members",
      "Supports the Student Handbook's rules on handling org funds",
      "Privacy first: names and emails never go on the blockchain",
    ],
  },
];

const FAQ = [
  {
    q: "Is this real money?",
    a: "Not yet. This prototype uses 'test pesos' on a test network, with 1 test peso standing for ₱1. Real collections still go through your org's usual process. Connecting GCash or cash is future work.",
  },
  {
    q: "Does the AI decide what gets paid?",
    a: "No. The AI only reads receipts. Plain rules compare the numbers, and anything unusual is marked 'Needs review.' People make every decision, and the AI can't approve, block or move money.",
  },
  {
    q: "Can officers still approve a bad expense?",
    a: "If enough officers agree, yes. What changes is that it can't be hidden: every approval is permanent, public to members and tied to the officer who made it.",
  },
  {
    q: "Who can sign in?",
    a: "Only University of Makati students with a UMak Google account (@umak.edu.ph). This is checked on our server, not just on the page.",
  },
  {
    q: "What is stored about me?",
    a: "Your name, UMak email, college, the orgs you join and your consent. Officers who approve also link a wallet. Your name and email never go on the blockchain.",
  },
];

function Check() {
  return (
    <svg
      className="mt-0.5 size-5 shrink-0 text-[#111c4e]"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ChainIcon() {
  return (
    <svg className="mt-0.5 size-5 shrink-0 text-[#f5ec3a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 0 0-5.656 0l-4 4a4 4 0 1 0 5.656 5.656l1.102-1.101m-.758-4.899a4 4 0 0 0 5.656 0l4-4a4 4 0 0 0-5.656-5.656l-1.1 1.1" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="mt-0.5 size-5 shrink-0 text-[#f5ec3a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ScrollIcon() {
  return (
    <svg className="mt-0.5 size-5 shrink-0 text-[#f5ec3a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">

      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-[#28336b] bg-[#111c4e] pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Logo size="sm" variant="light" />
          <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Sections">
            <a href="#how" className="text-white/70 transition hover:text-[#f5ec3a]">How it works</a>
            <a href="#benefits" className="text-white/70 transition hover:text-[#f5ec3a]">Benefits</a>
            <a href="#trust" className="text-white/70 transition hover:text-[#f5ec3a]">Why trust it</a>
            <a href="#faq" className="text-white/70 transition hover:text-[#f5ec3a]">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/auth/sign-in"
              className="hidden min-h-9 items-center rounded-lg px-3 text-sm font-semibold text-white/80 hover:bg-white/10 sm:inline-flex"
            >
              Sign in
            </Link>
            <Link
              href="/auth/sign-up"
              className="inline-flex min-h-9 items-center rounded-lg bg-[#f5ec3a] px-4 text-sm font-bold text-[#111c4e] transition hover:bg-[#ddd311]"
            >
              Get started
            </Link>
            {/* Mobile hamburger */}
            <details className="relative md:hidden">
              <summary
                className="grid size-9 cursor-pointer list-none place-items-center rounded-lg text-white hover:bg-white/10 [&::-webkit-details-marker]:hidden"
                aria-label="Menu"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </summary>
              <div className="absolute right-0 mt-1 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                {[
                  ["#how", "How it works"],
                  ["#benefits", "Benefits"],
                  ["#trust", "Why trust it"],
                  ["#faq", "FAQ"],
                ].map(([href, label]) => (
                  <a key={href} href={href} className="block rounded-lg px-3 py-2.5 text-sm text-[#111c4e] hover:bg-gray-50">
                    {label}
                  </a>
                ))}
                <Link href="/auth/sign-in" className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#111c4e] hover:bg-gray-50">
                  Sign in
                </Link>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main className="flex-1">

        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section className="bg-[#111c4e] pb-16 pt-14 sm:pt-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            {/* Left column */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f5ec3a]/30 bg-[#f5ec3a]/10 px-3 py-1 text-xs font-semibold text-[#f5ec3a]">
                Built for University of Makati
              </span>
              <h1 className="mt-5 text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Know where your org&apos;s dues go.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                HeronKaban keeps org funds in a shared treasury that releases money only when several officers approve. Every receipt is checked by AI, and every member can see the full history.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/auth/sign-up"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#f5ec3a] px-7 text-base font-bold text-[#111c4e] transition hover:bg-[#ddd311]"
                >
                  Create your account
                </Link>
                <Link
                  href="/auth/sign-in"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/30 px-7 text-base font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
                >
                  Sign in with UMak Google
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Blockchain verified", "AI-powered receipts", "UMak accounts only"].map((t) => (
                  <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-white/40">Prototype on a test network · no real money</p>
            </div>

            {/* Right column — Heron + treasury card */}
            <div className="flex flex-col items-center gap-6 lg:items-end">
              <HeronHero height={260} />
              {/* Floating treasury preview */}
              <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Example org treasury</p>
                <div className="mt-2 flex items-end justify-between">
                  <p className="text-3xl font-black text-white">₱18,450</p>
                  <span className="flex items-center gap-1 text-xs font-medium text-[#f5ec3a]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-3.5" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 0 0-5.656 0l-4 4a4 4 0 1 0 5.656 5.656l1.102-1.101m-.758-4.899a4 4 0 0 0 5.656 0l4-4a4 4 0 0 0-5.656-5.656l-1.1 1.1" />
                    </svg>
                    Verified on-chain
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex items-center justify-between gap-3 rounded-lg bg-white/10 p-2.5">
                    <span>
                      <span className="block font-medium text-white">Tarpaulin for Org Week</span>
                      <span className="text-xs text-white/50">Approved by 2 of 3 officers</span>
                    </span>
                    <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-medium text-green-400">Released</span>
                  </li>
                  <li className="flex items-center justify-between gap-3 rounded-lg bg-white/10 p-2.5">
                    <span>
                      <span className="block font-medium text-white">Seminar snacks</span>
                      <span className="text-xs text-white/50">Receipt total differs from request</span>
                    </span>
                    <span className="rounded-full bg-[#f5ec3a]/20 px-2 py-0.5 text-xs font-medium text-[#f5ec3a]">Needs review</span>
                  </li>
                  <li className="flex items-center justify-between gap-3 rounded-lg bg-white/10 p-2.5">
                    <span>
                      <span className="block font-medium text-white">Membership dues</span>
                      <span className="text-xs text-white/50">42 payments this sem</span>
                    </span>
                    <span className="font-bold text-green-400">+₱8,400</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Problem ─────────────────────────────────────────────────────── */}
        <section className="bg-white px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-black text-[#111c4e] sm:text-4xl">
              The problem we&apos;re solving
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                ["Hard to follow", "Liquidation reports are mostly piles of receipts. Members can't easily tell if spending matched the event's purpose."],
                ["One person holds the trust", "Everyone has to trust the treasurer's records, which can be edited or misread, even by honest mistake."],
                ["Manual tracking", "Spreadsheets and paper slow officers down, and any error can look like misuse."],
              ].map(([t, b]) => (
                <div key={t} className="rounded-xl border-l-4 border-[#f5ec3a] bg-gray-50 p-5">
                  <p className="font-bold text-[#111c4e]">{t}</p>
                  <p className="mt-2 text-sm text-gray-700">{b}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-gray-600">
              HeronKaban makes spending visible and checkable. It doesn&apos;t accuse anyone: it gives honest officers an easy way to show their work.
            </p>
          </div>
        </section>

        {/* ── How it works ────────────────────────────────────────────────── */}
        <section id="how" className="bg-[#111c4e] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-black text-white sm:text-4xl">How it works</h2>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="rounded-xl bg-white/8 p-5 ring-1 ring-white/10">
                  <span className="grid size-9 place-items-center rounded-full bg-[#f5ec3a] text-sm font-black text-[#111c4e]">
                    {i + 1}
                  </span>
                  <p className="mt-4 font-bold text-white">{s.title}</p>
                  <p className="mt-2 text-sm text-white/65">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Benefits ─────────────────────────────────────────────────────── */}
        <section id="benefits" className="bg-white px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-black text-[#111c4e] sm:text-4xl">Benefits</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {BENEFITS.map((b) => (
                <div key={b.who} className="overflow-hidden rounded-xl border border-gray-200">
                  <div className="bg-[#111c4e] px-5 py-3">
                    <p className="font-bold text-white">{b.who}</p>
                  </div>
                  <ul className="space-y-3 p-5 text-sm text-gray-700">
                    {b.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <Check />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Trust ────────────────────────────────────────────────────────── */}
        <section id="trust" className="bg-[#28336b] px-4 py-16 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">Why use a blockchain?</h2>
              <p className="mt-3 text-white/70">
                A normal database can be edited by whoever runs it. HeronKaban keeps the money in a small program on BNB Smart Chain — a shared record book nobody owns. Its rules are public and nobody can bend them, including us.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                <li className="flex gap-3">
                  <ChainIcon />
                  Money leaves only when enough different officers approve. One officer can never move funds alone.
                </li>
                <li className="flex gap-3">
                  <LockIcon />
                  Each receipt&apos;s digital fingerprint is recorded, so a swapped or edited receipt shows as &quot;doesn&apos;t match.&quot;
                </li>
                <li className="flex gap-3">
                  <ScrollIcon />
                  Payments, approvals and releases form a history that can&apos;t be rewritten.
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">What the AI does, and doesn&apos;t</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white/10 p-4 ring-1 ring-white/10">
                  <p className="font-bold text-[#f5ec3a]">Does</p>
                  <ul className="mt-3 space-y-2 text-sm text-white/75">
                    <li className="flex gap-2"><span className="mt-0.5 text-[#f5ec3a]">→</span> Reads the receipt&apos;s total, items and date</li>
                    <li className="flex gap-2"><span className="mt-0.5 text-[#f5ec3a]">→</span> Flags mismatched totals, duplicate receipts, over-budget spending and unusual purchase mixes</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-white/10 p-4 ring-1 ring-white/10">
                  <p className="font-bold text-[#f5ec3a]">Doesn&apos;t</p>
                  <ul className="mt-3 space-y-2 text-sm text-white/75">
                    <li className="flex gap-2"><span className="mt-0.5 text-white/40">×</span> Approve, block or move money</li>
                    <li className="flex gap-2"><span className="mt-0.5 text-white/40">×</span> Accuse anyone: notes say &quot;Needs review&quot;</li>
                    <li className="flex gap-2"><span className="mt-0.5 text-white/40">×</span> Replace the officers&apos; judgment</li>
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/50">
                Honest limits: the record proves who approved what and when, not that a receipt is genuine. Officers who agree can still approve a bad expense, but it can&apos;t be hidden.
              </p>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────────── */}
        <section id="faq" className="bg-gray-50 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-black text-[#111c4e] sm:text-4xl">Questions</h2>
            <div className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white">
              {FAQ.map((f) => (
                <details key={f.q} className="group px-5 py-4">
                  <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-[#111c4e] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f5ec3a] text-[#111c4e] transition group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-gray-700">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="bg-[#f5ec3a] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="text-3xl font-black text-[#111c4e] sm:text-4xl">
              Ready to open your org&apos;s books?
            </h2>
            <p className="mt-3 text-[#111c4e]/70">
              Join your org as a member, or create one as an officer.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/auth/sign-up"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#111c4e] px-8 text-base font-bold text-white transition hover:bg-[#28336b]"
              >
                Create your account
              </Link>
              <Link
                href="/auth/sign-in"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-[#111c4e] px-8 text-base font-bold text-[#111c4e] transition hover:bg-[#111c4e] hover:text-white"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="bg-[#111c4e] px-4 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center sm:px-6">
        <p className="text-sm text-white/70">
          HeronKaban · Heron for the UMak mascot, kaban for treasury chest
        </p>
        <p className="mt-1 text-xs text-white/40">
          University of Makati · BCC 2026 × Binance Academy Hackathon prototype · test network, no real funds
        </p>
      </footer>
    </div>
  );
}
