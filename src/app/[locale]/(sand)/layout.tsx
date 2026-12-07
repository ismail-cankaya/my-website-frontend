import type { ReactNode } from "react";

import { PageShell } from "@/components/layout/PageShell";

// Reading pages (blog and news article details, Phase 3) use the light sand background.
export default function SandLayout({ children }: { children: ReactNode }) {
  return <PageShell theme="sand">{children}</PageShell>;
}
