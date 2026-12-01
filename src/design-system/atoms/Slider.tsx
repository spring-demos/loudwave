import styles from "./Slider.module.css";
export function Slider({ label, value, min = 0, max = 100, onChange, disabled }: { label: string; value: number; min?: number; max?: number; onChange: (value: number) => void; disabled?: boolean }) {
  return <input className={styles.root} type="range" aria-label={label} min={min} max={max} value={value} disabled={disabled} onChange={(event) => onChange(Number(event.target.value))} />;
}
