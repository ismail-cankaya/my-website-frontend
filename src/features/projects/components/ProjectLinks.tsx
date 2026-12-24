import { useTranslations } from "next-intl";

import { ButtonAnchor } from "@/components/ui/Button";

import type { ProjectLinks as Links } from "../types";
import styles from "./ProjectLinks.module.css";

// The order of the buttons; the first one there is becomes the main button.
const LINK_ORDER = ["live", "download", "repository"] as const;

type ProjectLinksProps = {
  links: Links;
};

// Where the project can be seen: the running site, a download, its code.
// A project without any link shows nothing here.
export function ProjectLinks({ links }: ProjectLinksProps) {
  const t = useTranslations("projects.links");
  const available = LINK_ORDER.filter((name) => links[name] !== "");

  if (available.length === 0) return null;

  return (
    <div className={styles.links}>
      {available.map((name, index) => (
        <ButtonAnchor
          key={name}
          href={links[name]}
          rel="noopener"
          variant={index === 0 ? "primary" : "ghost"}
        >
          {t(name)}
          <span aria-hidden="true">↗</span>
        </ButtonAnchor>
      ))}
    </div>
  );
}
