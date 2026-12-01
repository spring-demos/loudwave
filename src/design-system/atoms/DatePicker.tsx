import { ArrowDown01Icon, ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { focusQuiet } from "../motion/focusQuiet.ts";
import { Icon } from "../sub-atoms/index.ts";
import { IconButton } from "./IconButton.tsx";
import styles from "./DatePicker.module.css";

type Props = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  "aria-label"?: string;
  defaultOpen?: boolean;
};

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year || 2026, (month || 1) - 1, day || 1);
}

function toIso(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function formatLong(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function sameDay(left: Date, right: Date) {
  return left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth() && left.getDate() === right.getDate();
}

function shift(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function monthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(date);
}

function buildDays(month: Date) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = shift(first, -first.getDay());
  return Array.from({ length: 42 }, (_, index) => shift(start, index));
}

export function DatePicker({ id, value, onChange, "aria-label": ariaLabel = "Date", defaultOpen = false }: Props) {
  const selected = parseDate(value);
  const label = formatLong(selected);
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(defaultOpen);
  const [cursor, setCursor] = useState(selected);
  const [visibleMonth, setVisibleMonth] = useState(new Date(selected.getFullYear(), selected.getMonth(), 1));
  const days = useMemo(() => buildDays(visibleMonth), [visibleMonth]);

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
    focusQuiet(grid.current);
  }, [open]);

  const move = (daysDelta: number) => {
    const next = shift(cursor, daysDelta);
    setCursor(next);
    setVisibleMonth(new Date(next.getFullYear(), next.getMonth(), 1));
  };

  const choose = (date: Date) => {
    onChange(toIso(date));
    setCursor(date);
    setOpen(false);
  };

  return (
    <div className={styles.root} ref={root}>
      <button
        id={id}
        type="button"
        className={styles.trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${ariaLabel} ${label}`}
        onClick={() => setOpen((next) => !next)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setCursor(selected);
            setVisibleMonth(new Date(selected.getFullYear(), selected.getMonth(), 1));
            setOpen(true);
          }
        }}
      >
        <span>{label}</span>
        <span className={open ? styles.chevronOpen : styles.chevron} aria-hidden="true">
          <Icon icon={ArrowDown01Icon} size={16} />
        </span>
      </button>
      <div className={styles.panel} data-open={open} inert={open ? undefined : true}>
        <div className={styles.clip}>
          <div id={panelId} className={styles.calendar} role="dialog" aria-label={ariaLabel}>
            <div className={styles.nav}>
              <IconButton
                icon={ArrowLeft01Icon}
                label="Previous month"
                onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}
              />
              <span className={styles.month}>{monthLabel(visibleMonth)}</span>
              <IconButton
                icon={ArrowRight01Icon}
                label="Next month"
                onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
              />
            </div>
            <div
              ref={grid}
              role="grid"
              aria-label={monthLabel(visibleMonth)}
              tabIndex={-1}
              className={styles.grid}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") move(-1);
                else if (event.key === "ArrowRight") move(1);
                else if (event.key === "ArrowUp") move(-7);
                else if (event.key === "ArrowDown") move(7);
                else if (event.key === "PageUp") setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1));
                else if (event.key === "PageDown") setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1));
                else if (event.key === "Enter" || event.key === " ") choose(cursor);
                else if (event.key === "Escape") setOpen(false);
                else return;
                event.preventDefault();
              }}
            >
              {WEEKDAYS.map((day) => (
                <span key={day} role="columnheader" className={styles.weekday}>
                  {day}
                </span>
              ))}
              {days.map((date) => {
                const inMonth = date.getMonth() === visibleMonth.getMonth();
                const picked = sameDay(date, selected);
                const active = sameDay(date, cursor);
                return (
                  <button
                    key={toIso(date)}
                    type="button"
                    role="gridcell"
                    aria-selected={picked}
                    data-active={active}
                    data-outside={inMonth ? undefined : true}
                    className={styles.day}
                    onClick={() => choose(date)}
                    onMouseEnter={() => setCursor(date)}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
