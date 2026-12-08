import styles from "./Flag.module.css";

export type CountryCode =
  | "US"
  | "GB"
  | "DE"
  | "BR"
  | "CA"
  | "MX"
  | "AU"
  | "JP"
  | "FR"
  | "NL"
  | "SE";

const stripes: Partial<Record<CountryCode, string[]>> = {
  DE: ["var(--lw-color-flag-navy)", "var(--lw-color-flag-red)", "var(--lw-color-flag-gold)"],
  FR: ["var(--lw-color-flag-blue)", "var(--lw-color-flag-white)", "var(--lw-color-flag-red)"],
  NL: ["var(--lw-color-flag-red)", "var(--lw-color-flag-white)", "var(--lw-color-flag-blue)"],
  MX: ["var(--lw-color-flag-green)", "var(--lw-color-flag-white)", "var(--lw-color-flag-red)"],
};

function Horizontal({ colors }: { colors: string[] }) {
  return (
    <span className={styles.col}>
      {colors.map((color) => (
        <span key={color} className={styles.stripe} style={{ background: color }} />
      ))}
    </span>
  );
}

function Vertical({ colors }: { colors: string[] }) {
  return (
    <span style={{ display: "flex", width: "100%", height: "100%" }}>
      {colors.map((color) => (
        <span key={color} className={styles.stripe} style={{ background: color }} />
      ))}
    </span>
  );
}

/** `size` is the flag's width in px; the height follows at 4:3. */
export function Flag({ code, label, size = 16 }: { code: CountryCode; label: string; size?: number }) {
  let body = <span style={{ background: "var(--lw-color-surface)", width: "100%" }} />;
  if (code === "US") {
    body = (
      <span className={styles.col}>
        <span className={styles.stripe} style={{ background: "var(--lw-color-flag-navy)" }} />
        <span className={styles.stripe} style={{ background: "var(--lw-color-flag-red)" }} />
        <span className={styles.stripe} style={{ background: "var(--lw-color-flag-white)" }} />
        <span className={styles.stripe} style={{ background: "var(--lw-color-flag-red)" }} />
      </span>
    );
  } else if (code === "GB" || code === "AU") {
    body = (
      <span className={styles.cross}>
        <span className={styles.barH} />
        <span className={styles.barV} />
        <span className={styles.barHRed} />
        <span className={styles.barVRed} />
      </span>
    );
  } else if (code === "JP") {
    body = (
      <span
        style={{
          width: "100%",
          background: "var(--lw-color-flag-white)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <span
          style={{
            height: "50%",
            aspectRatio: 1,
            borderRadius: 999,
            background: "var(--lw-color-flag-red)",
          }}
        />
      </span>
    );
  } else if (code === "BR") {
    body = (
      <span
        style={{
          width: "100%",
          background: "var(--lw-color-flag-green)",
          display: "grid",
          placeItems: "center",
        }}
      >
        <span
          style={{
            width: "62.5%",
            height: "66.67%",
            clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
            background: "var(--lw-color-flag-yellow)",
          }}
        />
      </span>
    );
  } else if (code === "CA") {
    body = (
      <Vertical
        colors={[
          "var(--lw-color-flag-red)",
          "var(--lw-color-flag-white)",
          "var(--lw-color-flag-red)",
        ]}
      />
    );
  } else if (code === "SE") {
    body = (
      <span className={styles.cross} style={{ background: "var(--lw-color-flag-blue)" }}>
        <span className={styles.barH} style={{ background: "var(--lw-color-flag-gold)" }} />
        <span className={styles.barV} style={{ background: "var(--lw-color-flag-gold)" }} />
      </span>
    );
  } else if (code === "FR" || code === "MX") {
    const colors = stripes[code];
    if (colors) body = <Vertical colors={colors} />;
  } else if (stripes[code]) {
    body = <Horizontal colors={stripes[code]} />;
  }

  return (
    <span className={styles.flag} style={{ width: size, borderRadius: size / 8 }} title={label} aria-hidden="true">
      {body}
    </span>
  );
}
