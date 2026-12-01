import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "../cn.ts";
import { Icon, type IconSvgElement } from "../sub-atoms/index.ts";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "regular" | "small";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconSvgElement;
  to?: string;
  children: ReactNode;
};

export function Button({
  variant = "secondary",
  size = "regular",
  icon,
  to,
  className,
  children,
  type = "button",
  disabled,
  ...rest
}: Props) {
  const cls = cn(
    styles.root,
    styles[variant],
    size === "small" && styles.small,
    disabled && styles.disabled,
    className,
  );
  const content = (
    <>
      {icon ? <Icon icon={icon} size={16} /> : null}
      {children}
    </>
  );
  if (to && !disabled) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <button className={cls} type={type} disabled={disabled} {...rest}>
      {content}
    </button>
  );
}
