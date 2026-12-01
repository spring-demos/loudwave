import type { ButtonHTMLAttributes } from "react";
import { cn } from "../cn.ts";
import { Icon, type IconSvgElement } from "../sub-atoms/index.ts";
import styles from "./IconButton.module.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: IconSvgElement;
  label: string;
  variant?: "ghost" | "secondary" | "primary";
  size?: number;
};

export function IconButton({
  icon,
  label,
  variant = "ghost",
  size = 16,
  className,
  type = "button",
  ...rest
}: Props) {
  return (
    <button
      type={type}
      className={cn(styles.root, styles[variant], className)}
      aria-label={label}
      {...rest}
    >
      <Icon icon={icon} size={size} />
    </button>
  );
}
