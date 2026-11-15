"use client";

import { useSyncExternalStore } from "react";
import { ToggleButton, useTheme } from "@once-ui-system/core";

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const snapshot = () => document.documentElement.getAttribute("data-theme") || "light";
const serverSnapshot = () => "light";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const currentTheme = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  return (
    <ToggleButton
      prefixIcon={nextTheme}
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
    />
  );
}
