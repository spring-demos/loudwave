import { ArrowDown01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../cn.ts";
import { focusQuiet } from "../motion/focusQuiet.ts";
import { Icon } from "../sub-atoms/index.ts";
import styles from "./Select.module.css";

type Option = { value: string; label: string };

type Props = {
  id?: string;
  value?: string;
  options: Option[];
  onChange?: (event: { target: { value: string } }) => void;
  invalid?: boolean;
  disabled?: boolean;
  "aria-label"?: string;
  defaultOpen?: boolean;
  className?: string;
};

export function Select({
  id,
  value,
  options,
  onChange,
  invalid,
  disabled,
  "aria-label": ariaLabel,
  defaultOpen = false,
  className,
}: Props) {
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(defaultOpen);
  const selected = options.findIndex((option) => option.value === value);
  const [cursor, setCursor] = useState(selected >= 0 ? selected : 0);
  const current = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    focusQuiet(root.current?.querySelector<HTMLElement>("[role='listbox']"));
  }, [open]);

  const choose = (next: string) => {
    onChange?.({ target: { value: next } });
    setOpen(false);
    focusQuiet(trigger.current);
  };

  const move = (delta: number) => {
    setCursor((index) => (index + delta + options.length) % options.length);
  };

  return (
    <div className={cn(styles.root, className)} ref={root}>
      <button
        ref={trigger}
        id={id}
        type="button"
        className={cn(styles.trigger, invalid && styles.invalid)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid || undefined}
        aria-label={[ariaLabel, current?.label].filter(Boolean).join(" ")}
        disabled={disabled}
        onClick={() => setOpen((next) => !next)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
            setCursor(selected >= 0 ? selected : 0);
          }
        }}
      >
        <span>{current?.label}</span>
        <span className={open ? styles.chevronOpen : styles.chevron}>
          <Icon icon={ArrowDown01Icon} size={16} />
        </span>
      </button>
      <div className={styles.panel} data-open={open} inert={open ? undefined : true}>
        <div className={styles.clip}>
          <div
            id={listId}
            role="listbox"
            aria-label={ariaLabel}
            className={styles.list}
            tabIndex={-1}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                move(1);
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                move(-1);
              } else if (event.key === "Home") {
                event.preventDefault();
                setCursor(0);
              } else if (event.key === "End") {
                event.preventDefault();
                setCursor(options.length - 1);
              } else if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                const option = options[cursor];
                if (option) choose(option.value);
              } else if (event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
                trigger.current?.focus();
              }
            }}
          >
            {options.map((option, index) => {
              const active = index === cursor;
              const picked = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={picked}
                  data-active={active}
                  className={styles.option}
                  onMouseEnter={() => setCursor(index)}
                  onClick={() => choose(option.value)}
                >
                  <span>{option.label}</span>
                  {picked ? <Icon icon={Tick02Icon} size={16} /> : <span className={styles.check} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
