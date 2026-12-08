import styles from "./WorldMap.module.css";

/** Map artwork is drawn in a 734 × 427 box; points use the same coordinates (their top-left corner). */
const W = 734;
const H = 427;
const R = 8;

/** `value` is shown with the map's `unit`, as in "425,951 streams". */
export type MapPoint = { name: string; x: number; y: number; value: string };

type Props = {
  src: string;
  alt: string;
  points: readonly MapPoint[];
  unit: string;
  /** Index of the point whose tooltip is showing. */
  active: number;
  onPick: (index: number) => void;
};

/** A world map with pickable points; the active point shows its name and value in a tooltip. */
export function WorldMap({ src, alt, points, unit, active, onPick }: Props) {
  const point = points[active];
  const cx = point.x + R;
  const cy = point.y + R;
  // Tooltip above the point, or below it near the top edge, kept inside the map.
  const tipX = Math.min(W - 150, Math.max(0, cx - 75));
  const tipY = cy - 95 < 0 ? cy + 19 : cy - 95;
  return (
    <div className={styles.map}>
      <img className={styles.img} src={src} alt={alt} />
      <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`}>
        {points.map((p, i) => (
          <circle
            key={p.name}
            className={styles.dot}
            cx={p.x + R}
            cy={p.y + R}
            r={R}
            role="button"
            tabIndex={0}
            aria-label={`${p.name}, ${p.value} ${unit}`}
            onMouseEnter={() => onPick(i)}
            onFocus={() => onPick(i)}
            onClick={() => onPick(i)}
          />
        ))}
        <g aria-hidden="true" pointerEvents="none">
          <rect
            className={styles.tip}
            x={tipX}
            y={tipY}
            width={150}
            height={76}
            rx={12}
          />
          <text className={styles.tipTitle} x={tipX + 14} y={tipY + 33}>
            {point.name}
          </text>
          <text className={styles.tipBody} x={tipX + 14} y={tipY + 59}>
            {point.value}
            {` ${unit}`}
          </text>
        </g>
      </svg>
    </div>
  );
}
