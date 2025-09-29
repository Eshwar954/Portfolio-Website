import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
const ThemeCtx = createContext({ night: false, toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }) {
  const [night, setNight] = useState(false);

  useEffect(() => {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setNight(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", night ? "dark" : "light");
  }, [night]);

  const value = useMemo(() => ({ night, toggle: () => setNight((v) => !v) }), [night]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}
