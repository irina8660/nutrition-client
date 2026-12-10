"use client";

import cn from "classnames";
import { useUiStore } from "@/store/uiStore";
import { MoonIcon } from "@/components/icons/MoonIcon";
import { SunIcon } from "@/components/icons/SunIcon";
import styles from "./ThemeSwitcher.module.scss";

export const ThemeSwitcher = () => {
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={cn(styles.switch, isDark && styles.dark)}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
    >
      <span className={styles.iconTravel}>
        <SunIcon className={cn(styles.icon, styles.sun)} />
        <MoonIcon className={cn(styles.icon, styles.moon)} />
      </span>
    </button>
  );
};
