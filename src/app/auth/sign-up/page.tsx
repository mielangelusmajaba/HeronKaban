import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { AuthShell, Card, PageLoading } from "@/components/ui";
import { getViewer } from "@/lib/auth";
import { ProfileForm } from "./ProfileForm";

export const metadata = { title: "Create account · HeronKaban" };

const STEPS = [
  "Continue with your UMak Google account",
  "Tell us your name and college",
  "Read and accept the terms",
  "Join or create your org",
];

async function SignUpBody() {
  const viewer = await getViewer();

  if (viewer?.profile.profileCompletedAt) redirect("/auth/continue");

  if (viewer) {
    return (
      <>
        <div className="mb-7">
          <span className="inline-flex items-center rounded-full bg-[#fef760] px-2.5 py-0.5 text-xs font-bold text-[#aca404]">
            Step 2 of 4
          </span>
          <h1 className="mt-2 text-2xl font-black text-[#111c4e]">Complete your profile</h1>
          <p className="mt-1 text-sm text-gray-500">Almost there — just your name and college.</p>
        </div>
        <Card className="!shadow-md">
          <ProfileForm email={viewer.email} defaultName={viewer.profile.fullName ?? ""} />
        </Card>
      </>
    );
  }

  return (
    <>
      <div className="mb-7">
        <h1 className="text-2xl font-black text-[#111c4e]">Create your account</h1>
        <p className="mt-1 text-sm text-gray-500">For University of Makati students only.</p>
      </div>
      <Card className="space-y-5 !shadow-md">
        <ol className="space-y-3">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-center gap-3 text-sm">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#111c4e] text-xs font-bold text-[#f5ec3a]">
                {i + 1}
              </span>
              <span className="text-gray-700">{s}</span>
            </li>
          ))}
        </ol>
        <div className="border-t border-gray-100 pt-4">
          <GoogleButton label="Sign up with UMak Google" />
        </div>
        <p className="text-xs text-gray-400">
          Your UMak Google account proves you&apos;re a UMak student. No password is created or stored by HeronKaban.
        </p>
      </Card>
      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href="/auth/sign-in"
          className="font-semibold text-[#111c4e] underline-offset-2 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}

export default function SignUpPage() {
  return (
    <AuthShell>
      <Suspense fallback={<PageLoading />}>
        <SignUpBody />
      </Suspense>
    </AuthShell>
  );
}
