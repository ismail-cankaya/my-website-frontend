import type { ComponentProps } from "react";

import { Link } from "@/lib/i18n/navigation";

import styles from "./Button.module.css";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "default" | "small";

type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

function getButtonClassName(
  { variant = "primary", size = "default" }: ButtonStyleProps,
  extra?: string,
) {
  return [styles.button, styles[variant], size === "small" && styles.small, extra]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = ComponentProps<"button"> & ButtonStyleProps;

// For actions on the same page (submit a form, open a menu).
export function Button({ variant, size, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={getButtonClassName({ variant, size }, className)} {...rest} />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyleProps;

// For going to another page. Looks like a button, behaves like a link.
export function ButtonLink({ variant, size, className, ...rest }: ButtonLinkProps) {
  return <Link className={getButtonClassName({ variant, size }, className)} {...rest} />;
}

type ButtonAnchorProps = ComponentProps<"a"> & ButtonStyleProps;

// For an address outside the site's pages: another website, a file. A plain link.
export function ButtonAnchor({ variant, size, className, ...rest }: ButtonAnchorProps) {
  return <a className={getButtonClassName({ variant, size }, className)} {...rest} />;
}
