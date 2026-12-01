import styles from "./RangePicker.module.css";

export type RangeOption = { id: string; label: string };

type Props = {
  options: RangeOption[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
};

export function RangePicker({ options, value, onChange, label = "Range" }: Props) {
  return (
    <div className={styles.root} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="radio"
          className={styles.option}
          aria-checked={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
