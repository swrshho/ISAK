"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  THEME_COOKIE_NAME,
  THEME_COOKIE_MAX_AGE,
  type Theme,
} from "@/lib/theme";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

interface ThemeProviderProps {
  children: ReactNode;
  initialTheme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export function ThemeProvider({
  children,
  initialTheme,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  const setTheme = useCallback((newTheme: Theme) => {
    // 1. Update the HTML attribute
    document.documentElement.setAttribute(
      "data-theme",
      newTheme
    );

    // 2. Persist the preference in a cookie
    const secure =
      window.location.protocol === "https:" ? "; Secure" : "";

    document.cookie =
      `${THEME_COOKIE_NAME}=${newTheme}; ` +
      `Path=/; ` +
      `Max-Age=${THEME_COOKIE_MAX_AGE}; ` +
      `SameSite=Lax${secure}`;

    // 3. Update React state
    setThemeState(newTheme);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
    }),
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error(
      "useTheme must be used within a ThemeProvider"
    );
  }

  return context;
}
