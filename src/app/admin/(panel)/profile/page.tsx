import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { getLoginPath } from "@/features/admin/adminGate";
import { ProfileEditor } from "@/features/admin/components/ProfileEditor";
import { getAdminProfile } from "@/features/admin/serverApi";
import type { AdminProfile } from "@/features/admin/types";
import { ApiError } from "@/lib/api-client";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("admin.profile");
  return { title: t("title") };
}

// An ended session sends the admin to sign in and back here.
async function loadProfile(): Promise<AdminProfile> {
  try {
    return await getAdminProfile();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(getLoginPath("/admin/profile"));
    }
    throw error;
  }
}

async function ProfileContent() {
  const profile = await loadProfile();

  // key: when the server sends a newer version, the form starts over from it.
  return <ProfileEditor key={profile.version} profile={profile} />;
}

// /admin/profile: the about page, the CV and the contact links.
export default function AdminProfilePage() {
  return (
    <Suspense>
      <ProfileContent />
    </Suspense>
  );
}
