import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";

import { LOGIN_PATH } from "@/features/admin/adminGate";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { getCurrentAdmin, getUnreadMessageCount } from "@/features/admin/serverApi";

// Asks the API who is signed in. proxy.ts already sent visitors without a cookie
// to the sign-in page; this catches an expired or invalid one.
async function SignedInShell({ children }: { children: ReactNode }) {
  const admin = await getCurrentAdmin();
  if (!admin) redirect(LOGIN_PATH);

  return (
    <AdminShell admin={admin} unreadMessages={await getUnreadMessageCount()}>
      {children}
    </AdminShell>
  );
}

// Every panel page (not the sign-in page) gets the menu on the left (Decision 3).
export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <SignedInShell>{children}</SignedInShell>
    </Suspense>
  );
}
