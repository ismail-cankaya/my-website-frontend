import type { ReactNode } from "react";

import { PageTransition } from "@/components/motion/PageTransition";

// Unlike a layout, a template is created again on every navigation,
// which replays the page entrance animation.
export default function NavyTemplate({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
