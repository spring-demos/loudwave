import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Button } from "../atoms/index.ts";
import styles from "./toast.module.css";

type ToastItem = { id: string; title: string };
type ToastApi = { push: (title: string) => void; dismiss: (id: string) => void; items: ToastItem[] };

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((title: string) => {
    const id = `${Date.now()}`;
    setItems((current) => [...current, { id, title }]);
  }, []);
  const dismiss = useCallback((id: string) => setItems((current) => current.filter((item) => item.id !== id)), []);
  const value = useMemo(() => ({ push, dismiss, items }), [dismiss, items, push]);
  return <ToastContext.Provider value={value}>{children}<ToastRegion /></ToastContext.Provider>;
}

export function useToast() {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast must be used inside ToastProvider");
  return api;
}

export function ToastRegion() {
  const api = useContext(ToastContext);
  if (!api) return null;
  return (
    <div className={styles.region} aria-live="polite">
      {api.items.map((item) => (
        <Button key={item.id} variant="secondary" className={styles.toast} onClick={() => api.dismiss(item.id)}>{item.title}</Button>
      ))}
    </div>
  );
}
