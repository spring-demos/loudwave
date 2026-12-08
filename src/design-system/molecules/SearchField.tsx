import { ArrowUp01Icon, CommandIcon, SearchIcon } from "@hugeicons/core-free-icons";
import type { FormEvent } from "react";
import { IconButton } from "../atoms/index.ts";
import { Icon, VisuallyHidden } from "../sub-atoms/index.ts";
import { cn } from "../cn.ts";
import styles from "./SearchField.module.css";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  id?: string;
  label?: string;
  /** `narrow` keeps the field to the sidebar width in a toolbar. */
  width?: "full" | "narrow";
};

export function SearchField({
  value,
  onChange,
  onSubmit,
  placeholder = "Search",
  id = "catalog-search",
  label = "Search",
  width = "full",
}: Props) {
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };
  return (
    <form
      className={cn(styles.form, width === "narrow" && styles.narrow)}
      onSubmit={submit}
      role="search"
      aria-label={label}
    >
      <Icon icon={SearchIcon} size={16} />
      <VisuallyHidden>
        <label htmlFor={id}>{label}</label>
      </VisuallyHidden>
      <input
        id={id}
        className={styles.input}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      <span className={styles.hint} aria-hidden="true">
        <Icon icon={CommandIcon} size={16} />
      </span>
      <IconButton icon={ArrowUp01Icon} label="Search" type="submit" />
    </form>
  );
}
