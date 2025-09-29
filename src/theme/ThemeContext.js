// src/theme/ThemeContext.js
import React, { createContext, useEffect, useMemo, useState } from "react";

export const ThemeContext = createContext({ theme: "light", toggle: () => {} });
const LS_KEY = "rj_theme_v1";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(LS_KEY) || "light");
  useEffect(() => { localStorage.setItem(LS_KEY, theme); }, [theme]);

  const value = useMemo(() => ({
    theme,
    toggle: () => setTheme(t => (t === "light" ? "dark" : "light")),
  }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
