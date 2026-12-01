import styles from "./Tabs.module.css";

export type TabOption = { id: string; label: string };

type Props = {
  tabs: TabOption[];
  value: string;
  onChange: (id: string) => void;
  label: string;
};

export function Tabs({ tabs, value, onChange, label }: Props) {
  return (
    <div className={styles.list} role="tablist" aria-label={label}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          className={styles.tab}
          aria-selected={tab.id === value}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
