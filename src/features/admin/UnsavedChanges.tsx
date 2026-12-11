"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { ConfirmDialog } from "./components/ConfirmDialog";

// Keeps the admin from losing typed work by accident:
// - closing the tab or reloading → the browser's own "Leave site?" warning,
// - a panel link (menu, "Projeler") → our dialog.

type UnsavedChangesContextValue = {
  setDirty: (isDirty: boolean) => void;
  confirmNavigation: (href: string) => void;
};

const UnsavedChangesContext = createContext<UnsavedChangesContextValue | null>(null);

export function UnsavedChangesProvider({ children }: { children: ReactNode }) {
  const t = useTranslations("admin.dialogs");
  const router = useRouter();
  const [isDirty, setDirty] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  function confirmNavigation(href: string) {
    if (isDirty) setPendingHref(href);
    else router.push(href);
  }

  function leave() {
    if (!pendingHref) return;
    setPendingHref(null);
    setDirty(false);
    router.push(pendingHref);
  }

  return (
    <UnsavedChangesContext.Provider value={{ setDirty, confirmNavigation }}>
      {children}
      <ConfirmDialog
        open={pendingHref !== null}
        title={t("leave.title")}
        body={t("leave.body")}
        confirmLabel={t("leave.confirm")}
        tone="danger"
        onConfirm={leave}
        onCancel={() => setPendingHref(null)}
      />
    </UnsavedChangesContext.Provider>
  );
}

/** The editor reports whether its form has unsaved changes. */
export function useUnsavedChanges(isDirty: boolean): void {
  const setDirty = useContext(UnsavedChangesContext)?.setDirty;

  useEffect(() => {
    setDirty?.(isDirty);
    return () => setDirty?.(false);
  }, [isDirty, setDirty]);

  useEffect(() => {
    if (!isDirty) return;

    // preventDefault is what makes the browser show its own warning.
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault();
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);
}

/** Goes to a panel address; asks first if the form has unsaved changes. */
export function useConfirmNavigation(): (href: string) => void {
  const router = useRouter();
  const context = useContext(UnsavedChangesContext);
  return context ? context.confirmNavigation : (href) => router.push(href);
}
