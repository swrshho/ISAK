export const THEMES = ["light", "dark", "system"] as const;

export type Theme = (typeof THEMES)[number];

export const DEFAULT_THEME: Theme = "system";

export const THEME_COOKIE_NAME = "isak-theme";

export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isValidTheme(
  value: string | undefined
): value is Theme {
  return THEMES.some((theme) => theme === value);
}