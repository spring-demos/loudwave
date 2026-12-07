import { ArrowRight01Icon, Home01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { Link } from "react-router";
import {
  Avatar,
  Button,
  IconButton,
  PlatformLogo,
  ProgressBar,
  type CountryCode,
} from "../design-system/atoms/index.ts";
import { Breadcrumbs, MenuItem } from "../design-system/molecules/index.ts";
import { Header } from "../design-system/organisms/index.ts";
import { Icon, Text, type IconSvgElement } from "../design-system/sub-atoms/index.ts";
import { IMG, type ImgKey } from "./data.ts";
import { useProto } from "./state.tsx";
import styles from "./layout.module.css";

/**
 * Window width below which the main column (window minus the fixed sidebar) is too narrow for side-by-side panels.
 * Keep in step with the 1180px media query in layout.module.css.
 */
export const NARROW = "(max-width: 1180px)";

/** True while the window matches a media query; updates when the window resizes. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function cover(key: ImgKey | string) {
  if (key in IMG) return IMG[key as ImgKey];
  return IMG.c09;
}

/** Prototype flag keys ("us", "uk", "de"…) to the design system's country codes. */
export function flagCode(flag: string): CountryCode {
  if (flag === "us") return "US";
  if (flag === "uk") return "GB";
  return flag.toUpperCase() as CountryCode;
}

/** Sender mark for a message: the platform logo for platforms, initials for people. */
export function SenderMark({ img, name, size = 32 }: { img: string; name: string; size?: number }) {
  if (img === "spotify") return <PlatformLogo id="spotify" size={size} />;
  if (img === "appleMusic") return <PlatformLogo id="apple" size={size} />;
  return <Avatar name={name} size={size} />;
}

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <div className={styles.crumbs}>
      <Link to="/" className={styles.crumbHome} aria-label="Home">
        <Icon icon={Home01Icon} size={16} />
      </Link>
      <Icon icon={ArrowRight01Icon} size={16} />
      <Breadcrumbs items={items} />
    </div>
  );
}

export function TitleRow({
  crumbs,
  title,
  actions,
}: {
  crumbs: { label: string; to?: string }[];
  title: string;
  actions?: ReactNode;
}) {
  return (
    <div className={styles.titleBlock}>
      <Crumbs items={crumbs} />
      <Header title={title} actions={actions} />
    </div>
  );
}

export function PanelHead({ title, meta, aside }: { title: string; meta?: string; aside?: ReactNode }) {
  return (
    <div className={styles.split}>
      <Text variant="heading">{title}</Text>
      {aside ??
        (meta ? (
          <Text variant="caption" tone="secondary">
            {meta}
          </Text>
        ) : null)}
    </div>
  );
}

export function Tile({ children }: { children: ReactNode }) {
  return <span className={styles.tile}>{children}</span>;
}

export function Figure({ value, unit }: { value: ReactNode; unit: ReactNode }) {
  return (
    <span className={styles.figure}>
      <Text variant="heading" as="span">
        {value}
      </Text>
      <Text variant="body" tone="secondary" as="span">
        {unit}
      </Text>
    </span>
  );
}

export function BarRow({ label, value, share }: { label: string; value?: string; share: number }) {
  return (
    <div className={styles.barRow}>
      <div className={styles.split}>
        <Text variant="label">{label}</Text>
        <Text variant="label">{value ?? `${share}%`}</Text>
      </div>
      <ProgressBar label={label} value={share} />
    </div>
  );
}

export function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className={styles.stat}>
      <Text variant="caption" tone="secondary">
        {label}
      </Text>
      <Text variant="title" as="p">
        {value}
      </Text>
      <Text variant="caption" tone="secondary">
        {hint}
      </Text>
    </div>
  );
}

/** A ghost button that opens a single-choice list (platform or period filters). */
export function PickMenu({
  id,
  label,
  value,
  options,
  onPick,
}: {
  id: string;
  label: string;
  value: string;
  options: readonly string[];
  onPick: (value: string) => void;
}) {
  const s = useProto();
  const open = s.pop === id;
  return (
    <div className={styles.menuWrap} data-pop-root="">
      <Button
        variant="ghost"
        size="small"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${value}`}
        onClick={() => s.patch({ pop: open ? null : id })}
      >
        {value}
      </Button>
      {open ? (
        <div className={styles.menu} role="menu" aria-label={label}>
          {options.map((option) => (
            <MenuItem
              key={option}
              label={option}
              trailing={option === value ? <Icon icon={Tick02Icon} size={16} /> : null}
              onSelect={() => {
                onPick(option);
                s.patch({ pop: null });
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** An icon button that opens a short list of actions. The list floats above its container, so it also works inside table cells. */
export function ActionMenu({
  id,
  label,
  icon,
  items,
  align = "right",
}: {
  id: string;
  label: string;
  icon: IconSvgElement;
  items: { label: string; onSelect: () => void }[];
  align?: "left" | "right";
}) {
  const s = useProto();
  const [at, setAt] = useState<{ top: number; left: number; right: number } | null>(null);
  const open = s.pop === id && at !== null;
  useEffect(() => {
    if (!open) return;
    const close = () => s.patch({ pop: null });
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open, s]);
  return (
    <div className={styles.menuWrap} data-pop-root="">
      <IconButton
        icon={icon}
        label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(event) => {
          if (open) {
            s.patch({ pop: null });
            return;
          }
          const box = event.currentTarget.getBoundingClientRect();
          setAt({ top: box.bottom, left: box.left, right: window.innerWidth - box.right });
          s.patch({ pop: id });
        }}
      />
      {open ? (
        <div
          className={`${styles.menu} ${styles.menuFloating}`}
          style={align === "left" ? { top: at.top, left: at.left, right: "auto" } : { top: at.top, right: at.right }}
          role="menu"
          aria-label={label}
        >
          {items.map((item) => (
            <MenuItem
              key={item.label}
              label={item.label}
              onSelect={() => {
                s.patch({ pop: null });
                item.onSelect();
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
