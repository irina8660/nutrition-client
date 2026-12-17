"use client";

import { useUiStore } from "@/store/uiStore";
import styles from "./page.module.scss";

const SWATCHES = ["#223125", "#C06C83", "#EEEBE4", "#909483", "#4D1419"];

export default function HomePage() {
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>Nutrition Client</h1>
        <p className={styles.description}>
          Тема сейчас: <strong>{theme}</strong>. Цвета берутся из CSS variables
          (`--color-*`), а не захардкожены в компонентах.
        </p>

        <div className={styles.swatches} aria-label="Палитра бренда">
          {SWATCHES.map((hex) => (
            <span
              key={hex}
              className={styles.swatch}
              style={{ background: hex }}
              title={hex}
            />
          ))}
        </div>

        <p className={styles.status}>Акцент: rose · фон/текст меняются с темой</p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.buttonPrimary}
            onClick={toggleTheme}
          >
            Переключить на {theme === "light" ? "тёмную" : "светлую"}
          </button>
        </div>
      </section>
    </div>
  );
}
