import styles from "./Stepper.module.css";
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return <ol className={styles.root}>{steps.map((step, index) => <li key={step} aria-current={index === current ? "step" : undefined}>{index + 1}. {step}</li>)}</ol>;
}
