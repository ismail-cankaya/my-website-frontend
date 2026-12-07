import type { ReactNode } from "react";

import { PageShell } from "@/components/layout/PageShell";

// Every page in the (navy) group (home, projects, about, contact, post lists)
// gets the navy background. The group name never appears in the URL.
export default function NavyLayout({ children }: { children: ReactNode }) {
  return <PageShell theme="navy">{children}</PageShell>;
}
