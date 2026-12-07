import type { ComponentProps } from "react";

import styles from "./Container.module.css";

type ContainerProps = ComponentProps<"div"> & {
  // "narrow" is the reading width used by articles (~720px).
  width?: "default" | "narrow";
};

// Centers content and applies the page margins of the 12-column grid.
export function Container({ width = "default", className, ...rest }: ContainerProps) {
  const classNames = [styles.container, width === "narrow" && styles.narrow, className];

  return <div className={classNames.filter(Boolean).join(" ")} {...rest} />;
}
