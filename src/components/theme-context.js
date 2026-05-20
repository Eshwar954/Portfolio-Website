import { createContext, useContext } from "react";

export const ThemeCtx = createContext({ night: false, toggle: () => {} });

export function useTheme() {
  return useContext(ThemeCtx);
}
