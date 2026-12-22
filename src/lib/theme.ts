export const themeKey = "portfolio-theme";

export const themeInitScript = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeKey)});
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
} catch {}`;
