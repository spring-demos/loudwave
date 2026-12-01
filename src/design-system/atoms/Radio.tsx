import styles from "./Radio.module.css";
type Option = { value: string; label: string };
export function RadioGroup({ name, label, value, options, onChange, disabled }: { name: string; label: string; value: string; options: Option[]; onChange: (value: string) => void; disabled?: boolean }) {
  return (
    <div role="radiogroup" aria-label={label} className={styles.group}>
      {options.map((option) => (
        <label key={option.value} className={styles.item}>
          <input className={styles.input} type="radio" name={name} value={option.value} checked={value === option.value} disabled={disabled} onChange={() => onChange(option.value)} />
          <span className={styles.dot} />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
}
