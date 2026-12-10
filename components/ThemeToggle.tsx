"use client";

import { useEffect, useState } from "react";
import { IconSun, IconMoon } from "@/components/icons";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    setTheme(root.classList.contains("dark") ? "dark" : "light");
    const sync = (event: StorageEvent) => {
      if (event.storageArea !== window.localStorage || (event.key !== "theme" && event.key !== null)) return;
      const dark = event.newValue === "dark" ||
        (event.newValue === null && window.matchMedia("(prefers-color-scheme: dark)").matches);
      root.classList.toggle("dark", dark);
      setTheme(dark ? "dark" : "light");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  if (!mounted) {
    return <div className="h-9 w-9" aria-hidden="true" />;
  }

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // The chosen theme still applies for this visit.
    }
  };

  return (
    <button
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink-soft hover:text-teal hover:border-teal/50 transition-colors"
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? <IconMoon className="w-[18px] h-[18px]" /> : <IconSun className="w-[18px] h-[18px]" />}
    </button>
  );
}
