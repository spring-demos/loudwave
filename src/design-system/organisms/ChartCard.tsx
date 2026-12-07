import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { ChartPoint, RangeId } from "../../data/model.ts";
import { RANGES } from "../../data/model.ts";
import { formatCompact, formatCount } from "../../data/format.ts";
import { Delta } from "../atoms/index.ts";
import { Legend, RangePicker } from "../molecules/index.ts";
import { Text } from "../sub-atoms/index.ts";
import panel from "./panel.module.css";
import styles from "./ChartCard.module.css";

type Props = {
  title: string;
  value: string;
  delta: number;
  hint: string;
  points: ChartPoint[];
  range: RangeId;
  onRangeChange: (range: RangeId) => void;
};

const pad = { left: 44, right: 8, top: 28, bottom: 28 };

function niceCeiling(value: number): number {
  if (value <= 0) return 1;
  const exponent = Math.floor(Math.log10(value));
  const base = 10 ** exponent;
  const fraction = value / base;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 2.5 ? 2.5 : fraction <= 5 ? 5 : 10;
  return nice * base;
}

export function ChartCard({ title, value, delta, hint, points, range, onRangeChange }: Props) {
  const labelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [hoverState, setHoverState] = useState<{ signature: string; index: number } | null>(null);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setWidth(Math.max(280, node.clientWidth)));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const signature = `${range}:${points.length}:${points[0]?.value ?? 0}`;
  const hover = hoverState?.signature === signature ? hoverState.index : null;
  const setHover = (index: number | null) => {
    setHoverState(index === null ? null : { signature, index });
  };

  const height = 220;
  const geometry = useMemo(() => {
    const max = Math.max(...points.map((point) => point.value), 1);
    const ceiling = niceCeiling(max * 1.08);
    const innerW = Math.max(1, width - pad.left - pad.right);
    const innerH = height - pad.top - pad.bottom;
    const xAt = (index: number) =>
      pad.left + (points.length <= 1 ? innerW / 2 : (index / (points.length - 1)) * innerW);
    const yAt = (pointValue: number) => pad.top + innerH - (pointValue / ceiling) * innerH;
    const line = points
      .map((point, index) => `${index === 0 ? "M" : "L"} ${xAt(index)} ${yAt(point.value)}`)
      .join(" ");
    const area = `${line} L ${xAt(points.length - 1)} ${pad.top + innerH} L ${xAt(0)} ${pad.top + innerH} Z`;
    let peak = 0;
    points.forEach((point, index) => {
      if (point.value > points[peak].value) peak = index;
    });
    const ticks = [0, 0.5, 1].map((step) => ({
      value: ceiling * step,
      y: yAt(ceiling * step),
    }));
    return { ceiling, xAt, yAt, line, area, peak, ticks, baseline: pad.top + innerH };
  }, [points, width]);

  const moveTo = (clientX: number) => {
    const svg = wrapRef.current?.querySelector("svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const local = ((clientX - rect.left) / rect.width) * width;
    let nearest = 0;
    let best = Infinity;
    points.forEach((_, index) => {
      const distance = Math.abs(geometry.xAt(index) - local);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    setHover(nearest);
  };

  const active = hover === null ? null : points[hover];
  const tooltipLeft = active ? geometry.xAt(hover ?? 0) : 0;
  const placeLeft = tooltipLeft > width * 0.62;

  return (
    <section className={panel.panel} aria-labelledby={labelId}>
      <div className={styles.metricRow}>
        <div>
          <Text id={labelId} variant="label" tone="secondary">
            {title}
          </Text>
          <Text variant="metric">{value}</Text>
          <Text variant="caption" tone="secondary">
            {hint}
          </Text>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
          <Delta value={delta} />
          <RangePicker
            options={[...RANGES]}
            value={range}
            onChange={(id) => onRangeChange(id as RangeId)}
            label="Streams range"
          />
        </div>
      </div>
      <div className={styles.figure} ref={wrapRef}>
        <svg
          className={styles.svg}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${title}. Peak ${formatCount(points[geometry.peak]?.value ?? 0)} on ${points[geometry.peak]?.title ?? ""}.`}
          tabIndex={0}
          onMouseMove={(event) => moveTo(event.clientX)}
          onMouseLeave={() => setHover(null)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            const start = hover ?? geometry.peak;
            const next = event.key === "ArrowRight" ? start + 1 : start - 1;
            setHover(Math.max(0, Math.min(points.length - 1, next)));
          }}
        >
          {geometry.ticks.map((tick) => (
            <g key={tick.value}>
              <line
                className={styles.grid}
                x1={pad.left}
                x2={width - pad.right}
                y1={tick.y}
                y2={tick.y}
              />
              <text className={styles.axis} x={0} y={tick.y + 4}>
                {formatCompact(tick.value)}
              </text>
            </g>
          ))}
          <path className={styles.area} d={geometry.area} />
          <path key={range} className={`${styles.line} ${styles.draw}`} d={geometry.line} pathLength={1} />
          {hover !== null ? (
            <line
              className={styles.grid}
              x1={geometry.xAt(hover)}
              x2={geometry.xAt(hover)}
              y1={pad.top}
              y2={geometry.baseline}
            />
          ) : null}
          <circle
            cx={geometry.xAt(geometry.peak)}
            cy={geometry.yAt(points[geometry.peak].value)}
            r="3.5"
            className={styles.peakDot}
          />
          <text
            className={styles.peak}
            x={geometry.xAt(geometry.peak)}
            y={Math.max(14, geometry.yAt(points[geometry.peak].value) - 10)}
            textAnchor="middle"
          >
            {`Peak ${formatCompact(points[geometry.peak].value)}`}
          </text>
          {points.map((point, index) =>
            point.label ? (
              <text
                key={`${point.title}-${index}`}
                className={styles.axis}
                x={geometry.xAt(index)}
                y={height - 8}
                textAnchor={index === 0 ? "start" : index === points.length - 1 ? "end" : "middle"}
              >
                {point.label}
              </text>
            ) : null,
          )}
        </svg>
        {active && hover !== null ? (
          <div
            className={styles.tooltip}
            style={{
              left: placeLeft ? undefined : tooltipLeft,
              right: placeLeft ? width - tooltipLeft : undefined,
              top: Math.max(0, geometry.yAt(active.value) - 64),
            }}
          >
            <Text variant="caption" tone="secondary">
              {active.title}
            </Text>
            <Text variant="label">{formatCount(active.value)} streams</Text>
          </div>
        ) : null}
      </div>
      <div className={styles.legendRow}>
        <Legend label="Streams" />
        <Text variant="caption" tone="secondary">
          Hover a point. Arrow keys move the marker.
        </Text>
      </div>
    </section>
  );
}
