import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { HeronMark } from "./HeronSVG";

// UMak-branded primitives. All colours follow the official UMak palette:
// Navy #111c4e · Yellow #f5ec3a · Blue #618dc2

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

// ─── Logo ────────────────────────────────────────────────────────────────────

export function Logo({
  href = "/",
  size = "md",
  variant = "dark",
}: {
  href?: string;
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "light";
}) {
  const px = size === "lg" ? 56 : size === "sm" ? 32 : 40;
  const text =
    size === "lg"
      ? "text-2xl font-black"
      : size === "sm"
        ? "text-base font-bold"
        : "text-lg font-bold";
  const color = variant === "light" ? "text-white" : "text-[#111c4e]";
  return (
    <Link href={href} className={cx("inline-flex items-center gap-2.5", text, color)}>
      <HeronMark size={px} />
      <span>HeronKaban</span>
    </Link>
  );
}

// ─── Buttons ─────────────────────────────────────────────────────────────────

export const btn = {
  base: "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5ec3a]",
  primary:
    "bg-[#111c4e] text-white hover:bg-[#28336b] active:bg-[#060e33]",
  secondary:
    "border border-[#111c4e] bg-white text-[#111c4e] hover:bg-[#c0d5f0]/30",
  danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
  ghost:
    "text-[#111c4e] hover:bg-[#c0d5f0]/30",
};

type Variant = "primary" | "secondary" | "danger" | "ghost";

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button className={cx(btn.base, btn[variant], className)} {...props} />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cx(btn.base, btn[variant], className)} {...props} />;
}

// ─── Card ────────────────────────────────────────────────────────────────────

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cx(
        "rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6",
        className,
      )}
      {...props}
    />
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────

const tones = {
  gray:   "bg-gray-100 text-gray-700",
  blue:   "bg-[#c0d5f0] text-[#111c4e]",
  green:  "bg-green-100 text-green-800",
  amber:  "bg-[#fef760] text-[#aca404]",
  red:    "bg-red-100 text-red-800",
  purple: "bg-purple-100 text-purple-800",
};

export function Badge({
  tone = "gray",
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

// ─── Form ────────────────────────────────────────────────────────────────────

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-sm font-medium text-[#111c4e]">{label}</span>
      {children}
      {hint && <span className="block text-xs text-gray-500">{hint}</span>}
    </label>
  );
}

export const inputCls =
  "block w-full min-h-11 rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111c4e] placeholder:text-gray-400 focus:border-[#618dc2] focus:outline-none focus:ring-2 focus:ring-[#618dc2]/30 sm:text-sm";

// ─── Stat ────────────────────────────────────────────────────────────────────

export function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <Card className="!p-4">
      <p className="text-xs font-semibold tracking-widest uppercase text-[#618dc2]">
        {label}
      </p>
      <p className="mt-1 text-xl font-bold break-words text-[#111c4e] sm:text-2xl">
        {value}
      </p>
      {sub && <div className="mt-1 text-xs text-gray-500">{sub}</div>}
    </Card>
  );
}

// ─── EmptyState ──────────────────────────────────────────────────────────────

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-center">
      <p className="font-medium text-[#111c4e]">{title}</p>
      {children && (
        <div className="mt-1 text-sm text-gray-600">{children}</div>
      )}
    </div>
  );
}

// ─── Notice ──────────────────────────────────────────────────────────────────

export function Notice({
  tone = "blue",
  children,
}: {
  tone?: "blue" | "amber" | "red" | "green";
  children: ReactNode;
}) {
  const t = {
    blue:  "border-[#8bb0dc] bg-[#c0d5f0]/30 text-[#111c4e]",
    amber: "border-[#ddd311] bg-[#fef760]/30 text-[#aca404]",
    red:   "border-red-300 bg-red-50 text-red-900",
    green: "border-green-300 bg-green-50 text-green-900",
  }[tone];
  return (
    <div className={cx("rounded-lg border p-3 text-sm", t)}>{children}</div>
  );
}

// ─── PageLoading ─────────────────────────────────────────────────────────────

export function PageLoading({ label = "Loading…" }: { label?: string }) {
  return (
    <div
      className="grid min-h-40 place-items-center p-8 text-sm text-gray-500"
      role="status"
      aria-live="polite"
    >
      <span className="inline-flex items-center gap-2">
        <span className="size-4 animate-spin rounded-full border-2 border-gray-300 border-t-[#111c4e]" />
        {label}
      </span>
    </div>
  );
}

// ─── AuthShell ───────────────────────────────────────────────────────────────

export function AuthShell({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* Left branding panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-[420px] lg:shrink-0 lg:flex-col lg:items-center lg:justify-center lg:gap-8 lg:bg-[#111c4e] lg:px-10 lg:py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          {/* Large heron illustration */}
          <svg
            width="140"
            height="234"
            viewBox="0 0 120 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <ellipse cx="62" cy="140" rx="28" ry="38" fill="#f5ec3a" />
            <path d="M36 130 Q62 118 88 130 Q75 138 62 140 Q48 138 36 130Z" fill="#ddd311" opacity="0.6" />
            <path d="M50 175 Q55 190 46 196 Q52 185 54 177Z" fill="#f5ec3a" />
            <path d="M62 178 Q64 194 58 198 Q61 186 62 178Z" fill="#f5ec3a" />
            <path d="M72 174 Q78 188 74 194 Q70 183 70 176Z" fill="#f5ec3a" />
            <path d="M56 108 Q52 85 54 60 Q55 50 60 44" stroke="#f5ec3a" strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M56 108 Q52 85 54 60 Q55 50 60 44" stroke="#fff989" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.3" />
            <ellipse cx="62" cy="38" rx="13" ry="11" fill="#f5ec3a" />
            <circle cx="67" cy="35" r="2.5" fill="#111c4e" />
            <circle cx="67.8" cy="34.3" r="0.8" fill="#f5ec3a" />
            <path d="M72 36 L100 38 L72 41Z" fill="#f5ec3a" />
            <path d="M54 30 Q44 18 32 20 Q42 24 52 32Z" fill="#f5ec3a" />
            <path d="M54 33 Q42 24 28 28 Q40 29 52 36Z" fill="#ddd311" opacity="0.7" />
            <path d="M55 176 Q53 185 52 196" stroke="#f5ec3a" strokeWidth="4" strokeLinecap="round" />
            <path d="M68 177 Q68 186 70 196" stroke="#f5ec3a" strokeWidth="4" strokeLinecap="round" />
            <path d="M52 196 L45 200 M52 196 L52 200 M52 196 L58 200" stroke="#f5ec3a" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M70 196 L63 200 M70 196 L70 200 M70 196 L76 200" stroke="#f5ec3a" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M36 136 Q62 126 88 136" stroke="#ddd311" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />
            <path d="M40 144 Q62 136 84 144" stroke="#ddd311" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.5" />
          </svg>
          <div>
            <p className="text-2xl font-black text-white tracking-tight">HeronKaban</p>
            <p className="mt-1 text-sm text-white/70">Transparent treasury for student organizations</p>
          </div>
          <div className="mt-2 rounded-full border border-white/20 px-4 py-1.5 text-xs text-white/60">
            University of Makati
          </div>
        </div>
      </div>

      {/* Right form area */}
      <div className="flex flex-1 flex-col bg-gray-50">
        {/* Mobile logo bar */}
        <header className="flex items-center gap-3 border-b border-gray-200 bg-[#111c4e] px-4 py-3 lg:hidden">
          <Logo href="/" size="sm" variant="light" />
        </header>
        <main className="flex flex-1 items-start justify-center px-4 py-10 sm:items-center sm:px-6">
          <div className={cx("w-full", wide ? "max-w-3xl" : "max-w-md")}>
            {children}
          </div>
        </main>
        <footer className="px-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-xs text-gray-400">
          University of Makati · BCC 2026 × Binance Academy Hackathon prototype · test network only
        </footer>
      </div>
    </div>
  );
}
