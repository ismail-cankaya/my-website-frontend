import type { ReactNode } from "react";

import { SiteFrame } from "@/features/shell/components/SiteFrame";

// Reading pages (blog and news article details, Phase 3) use the light sand background.
export default function SandLayout({ children }: { children: ReactNode }) {
  return <SiteFrame theme="sand">{children}</SiteFrame>;
}
