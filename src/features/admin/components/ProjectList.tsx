"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { refreshSiteContent, reorderProjects } from "../browserApi";
import { formatUpdatedAt, getDisplayTitle, getStatusKind } from "../display";
import type { AdminProjectSummary } from "../types";
import styles from "./ProjectList.module.css";
import { StatusBadge } from "./StatusBadge";

type Direction = -1 | 1;

function moveItem<T>(items: T[], index: number, direction: Direction): T[] {
  const moved = [...items];
  const [item] = moved.splice(index, 1);
  moved.splice(index + direction, 0, item);
  return moved;
}

type ProjectListProps = {
  projects: AdminProjectSummary[];
  // The server's clock when the page was rendered, so the server and the
  // browser write the same "2 saat önce".
  now: string;
};

// The project list in site order. "Up" / "down" save the new order at once
// (PUT /admin/projects/order); while that runs, no other move is possible.
export function ProjectList({ projects, now }: ProjectListProps) {
  const t = useTranslations("admin.projects");
  const router = useRouter();
  const [items, setItems] = useState(projects);
  // Next.js keeps visited pages (React Activity) and their state. When the page
  // sends a new list (revisit, refresh), show it instead of the kept one.
  const [shownProjects, setShownProjects] = useState(projects);
  if (projects !== shownProjects) {
    setShownProjects(projects);
    setItems(projects);
  }
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  // The button to focus once saving ends: "<project id>:<direction>".
  const focusTarget = useRef<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());

  // After a move, keep the keyboard focus on the moved project's button.
  useEffect(() => {
    if (isSaving || !focusTarget.current) return;
    buttons.current.get(focusTarget.current)?.focus();
    focusTarget.current = null;
  }, [isSaving]);

  async function move(index: number, direction: Direction) {
    const previous = items;
    const next = moveItem(items, index, direction);
    const newIndex = index + direction;
    const canKeepDirection = newIndex + direction >= 0 && newIndex + direction < next.length;
    const focusDirection = canKeepDirection ? direction : -direction;

    setItems(next);
    setIsSaving(true);
    setHasError(false);
    focusTarget.current = `${next[newIndex].id}:${focusDirection}`;

    try {
      await reorderProjects(next.map((project) => project.id));
      // The order is saved; if the site's cache cannot be dropped now, it refreshes within the hour.
      await refreshSiteContent("projects").catch(() => undefined);
      router.refresh();
    } catch {
      setItems(previous);
      setHasError(true);
    } finally {
      setIsSaving(false);
    }
  }

  function registerButton(key: string) {
    return (element: HTMLButtonElement | null) => {
      if (element) buttons.current.set(key, element);
      else buttons.current.delete(key);
    };
  }

  const nowDate = new Date(now);

  return (
    <div className={styles.wrapper}>
      {hasError && (
        <p role="alert" className={styles.error}>
          {t("orderFailed")}
        </p>
      )}
      <ul className={styles.list} aria-label={t("listLabel")}>
        {items.map((project, index) => {
          const title = getDisplayTitle(project.titles, t("untitled"));
          const time = formatUpdatedAt(project.updatedAt, nowDate);
          // Sample (seed) content has no editor: then only the time is shown.
          const updated = project.updatedBy
            ? t("updatedBy", { name: project.updatedBy.name, time })
            : time;

          return (
            <li key={project.id} className={styles.row}>
              <div className={styles.order}>
                <button
                  type="button"
                  ref={registerButton(`${project.id}:-1`)}
                  className={styles.move}
                  aria-label={t("moveUp", { title })}
                  disabled={isSaving || index === 0}
                  onClick={() => move(index, -1)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  ref={registerButton(`${project.id}:1`)}
                  className={styles.move}
                  aria-label={t("moveDown", { title })}
                  disabled={isSaving || index === items.length - 1}
                  onClick={() => move(index, 1)}
                >
                  ↓
                </button>
              </div>
              <Link href={`/admin/projects/${project.id}`} className={styles.title}>
                {title}
              </Link>
              <StatusBadge kind={getStatusKind(project)} />
              <span className={styles.meta}>{updated}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
