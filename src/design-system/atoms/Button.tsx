import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router";
import { useReady } from "../motion/useReady.ts";
import { useWidthMorph } from "../motion/useWidthMorph.ts";
import { cn } from "../cn.ts";
import { Icon, type IconSvgElement } from "../sub-atoms/index.ts";
import { Spinner } from "./Spinner.tsx";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "regular" | "small";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconSvgElement;
  /** Shown after the label at 20px, such as the arrow on a button that opens a menu. */
  trailingIcon?: IconSvgElement;
  to?: string;
  loading?: boolean;
  iconOnly?: boolean;
  children?: ReactNode;
};

export function Button({
  variant = "secondary",
  size = "regular",
  icon,
  trailingIcon,
  to,
  loading = false,
  iconOnly = false,
  className,
  children,
  type = "button",
  disabled,
  onClick,
  ...rest
}: Props) {
  const ready = useReady();
  const label = typeof children === "string" ? children : "label";
  const morphRef = useWidthMorph(`${label}|${loading ? "busy" : "idle"}|${icon ? "icon" : ""}`);
  const seen = useRef(label);
  const [entered, setEntered] = useState(true);
  useEffect(() => {
    if (!ready || seen.current === label) return;
    seen.current = label;
    setEntered(false);
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [label, ready]);

  const cls = cn(
    styles.root,
    styles[variant],
    size === "small" && styles.small,
    (iconOnly || (!children && icon)) && styles.iconOnly,
    disabled && styles.disabled,
    className,
  );
  const content = (
    <>
      {icon || loading ? (
        <span className={styles.icon} data-enter={entered ? "true" : "false"} key={loading ? "spin" : "icon"}>
          {loading ? <Spinner /> : icon ? <Icon icon={icon} size={16} /> : null}
        </span>
      ) : null}
      {children ? (
        <span className={styles.label} data-enter={entered ? "true" : "false"}>
          {children}
          {loading ? <span className={styles.sheen} /> : null}
        </span>
      ) : null}
      {trailingIcon ? (
        <span className={cn(styles.icon, styles.trailing)} data-enter={entered ? "true" : "false"}>
          <Icon icon={trailingIcon} size={20} />
        </span>
      ) : null}
    </>
  );
  if (to && !disabled && !loading) {
    return (
      <Link to={to} className={cls} data-ready={ready || undefined} ref={morphRef as never}>
        {content}
      </Link>
    );
  }
  return (
    <button
      className={cls}
      type={type}
      disabled={disabled}
      data-ready={ready || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      ref={morphRef as never}
      onClick={(event) => {
        if (loading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...rest}
    >
      {content}
    </button>
  );
}
