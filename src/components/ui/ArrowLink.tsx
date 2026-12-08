import type { ComponentProps } from "react";

import { Link } from "@/lib/i18n/navigation";

import styles from "./ArrowLink.module.css";

type ArrowLinkProps = ComponentProps<typeof Link> & {
  // "back" puts the arrow before the text and points it left.
  direction?: "forward" | "back";
};

// A text link with an arrow that slides a little on hover: "All projects →".
export function ArrowLink({ direction = "forward", className, children, ...rest }: ArrowLinkProps) {
  const isBack = direction === "back";
  const classNames = [styles.link, isBack && styles.back, className];

  return (
    <Link className={classNames.filter(Boolean).join(" ")} {...rest}>
      {isBack && (
        <span className={styles.arrow} aria-hidden="true">
          ←
        </span>
      )}
      {children}
      {!isBack && (
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      )}
    </Link>
  );
}
