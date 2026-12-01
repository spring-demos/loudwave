import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Button } from "../atoms/index.ts";
import { motion } from "../tokens/motion.ts";
import styles from "./toast.module.css";

type ToastItem = { id: string; title: string; leaving: boolean };
type ToastApi = { push: (title: string, id?: string) => string; dismiss: (id: string) => void; items: ToastItem[] };

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((title: string, id = `${Date.now()}`) => {
    setItems((current) => [...current.filter((item) => item.id !== id), { id, title, leaving: false }]);
    return id;
  }, []);
  const dismiss = useCallback((id: string) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, leaving: true } : item)));
    window.setTimeout(() => setItems((current) => current.filter((item) => item.id !== id)), motion.listIn);
  }, []);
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
        <Button key={item.id} variant="secondary" className={styles.toast} data-leaving={item.leaving || undefined} onClick={() => api.dismiss(item.id)}>{item.title}</Button>
      ))}
    </div>
  );
}
