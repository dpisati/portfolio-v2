"use client";

import { ToggleButton, useTheme } from "@once-ui-system/core";
import styles from "./Header.module.scss";

export const ThemeToggle = () => {
  const { setTheme } = useTheme();

  return (
    <ToggleButton
      size="l"
      className={styles.themeToggle}
      prefixIcon="light"
      suffixIcon="dark"
      aria-label="Theme: toggle light and dark mode"
      onClick={() => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
    />
  );
};
