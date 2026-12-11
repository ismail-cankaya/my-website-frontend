import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { safeNextPath } from "@/features/admin/adminGate";
import { LoginPanel } from "@/features/admin/components/LoginPanel";
import { getCurrentAdmin } from "@/features/admin/serverApi";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.login");
  return { title: t("title") };
}

type LoginPageProps = PageProps<"/admin/login">;

// Reads the cookie and the address, so it renders on every request (inside Suspense).
async function LoginContent({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const nextPath = safeNextPath(typeof next === "string" ? next : null);

  // Already signed in: go straight on. If the API cannot be reached, show the form.
  const admin = await getCurrentAdmin().catch(() => null);
  if (admin) redirect(nextPath);

  return <LoginPanel next={nextPath} />;
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <Suspense>
      <LoginContent {...props} />
    </Suspense>
  );
}
