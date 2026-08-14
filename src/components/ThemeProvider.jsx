import React, { useEffect, useMemo, useState } from "react";
import { ThemeCtx } from "./theme-context.js";

export function ThemeProvider({ children }) {
  const [night, setNight] = useState(() => {
    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme === "dark") return true;
    if (savedTheme === "light") return false;
    //return window.matchMedia("(prefers-color-scheme: dark)").matches;
    return false;
  });

  useEffect(() => {
    const theme = night ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [night]);

  const value = useMemo(() => ({ night, toggle: () => setNight((v) => !v) }), [night]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}
