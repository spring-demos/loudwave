import { useEffect, useRef, useState } from "react";
import { easeOutQuart, motion, motionOff } from "../tokens/motion.ts";
import styles from "./NumberTicker.module.css";

type Props = {
  value: number;
  format?: (value: number) => string;
};

const defaultFormat = (value: number) => new Intl.NumberFormat("en-US").format(Math.round(value));

export function NumberTicker({ value, format = defaultFormat }: Props) {
  const root = useRef<HTMLSpanElement>(null);
  const seen = useRef(false);
  const last = useRef<string | null>(null);
  const target = format(value);
  const [from, setFrom] = useState(target);
  const [play, setPlay] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const begin = () => {
      const previous = last.current ?? format(0);
      last.current = target;
      setFrom(previous);
      setPlay((count) => count + 1);
    };
    if (seen.current) {
      begin();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      seen.current = true;
      observer.disconnect();
      begin();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [format, target]);

  const fromChars = from.padStart(target.length, " ").split("");
  const chars = target.split("");
  const direction = value >= 0 && from.trim().startsWith("-") ? 1 : Number(target.replace(/\D/g, "")) >= Number(from.replace(/\D/g, "") || "0") ? 1 : -1;

  return (
    <span ref={root} className={styles.root}>
      <span className={styles.live}>{target}</span>
      <span className={styles.visual} aria-hidden="true">
        {chars.map((char, index) =>
          /\d/.test(char) ? (
            <Digit
              key={`${index}-${play}`}
              from={Number(fromChars[index]) || 0}
              to={Number(char)}
              direction={direction}
            />
          ) : (
            <span key={`${index}-m`} className={styles.mark}>
              {char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}

function Digit({ from, to, direction }: { from: number; to: number; direction: 1 | -1 }) {
  const reel = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = reel.current;
    const frame = el?.parentElement;
    if (!el || !frame) return;
    const height = frame.getBoundingClientRect().height || 1;
    let end = to;
    if (direction > 0 && to < from) end = to + 10;
    if (direction < 0 && to > from) end = to - 10;
    if (motionOff()) {
      el.style.transform = `translateY(${-to * height}px)`;
      return;
    }
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / motion.ticker);
      const current = from + (end - from) * easeOutQuart(t);
      const wrapped = ((current % 10) + 10) % 10;
      el.style.transform = `translateY(${-wrapped * height}px)`;
      if (t < 1) raf = requestAnimationFrame(step);
      else el.style.transform = `translateY(${-to * height}px)`;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [direction, from, to]);

  return (
    <span className={styles.digit}>
      <span ref={reel} className={styles.reel}>
        {Array.from({ length: 10 }, (_, digit) => (
          <span key={digit}>{digit}</span>
        ))}
      </span>
    </span>
  );
}
