export type Theme = "light" | "dark";
export const THEME_KEY = "theme";
export const THEME_COLORS: Record<Theme, string> = { light: "#fdfefb", dark: "#171d1a" };

/** Runs in <head> before first paint, so a saved dark theme never flashes light. Light is the default. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark"){document.documentElement.dataset.theme="dark"}}catch(e){}`;
