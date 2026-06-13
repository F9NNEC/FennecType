export type ThemeId = "fennec-dark" | "sand-dune" | "clay-pot" | "oasis-green";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  gradientClass: string; // Tailwind gradient class
  accentColor: string; // Tailwind color class
}

const THEMES: Record<ThemeId, ThemeConfig> = {
  "fennec-dark": {
    id: "fennec-dark",
    name: "Fennec Terracotta",
    gradientClass: "from-[#161311] to-[#0f0d0c]",
    accentColor: "text-[#ffb59e] border-[#ffb59e]"
  },
  "sand-dune": {
    id: "sand-dune",
    name: "Sand Dune",
    gradientClass: "from-[#1d1916] to-[#120f0e]",
    accentColor: "text-[#e6cbb8] border-[#e6cbb8]"
  },
  "clay-pot": {
    id: "clay-pot",
    name: "Clay Pot",
    gradientClass: "from-[#201512] to-[#110c0a]",
    accentColor: "text-[#f5bcad] border-[#f5bcad]"
  },
  "oasis-green": {
    id: "oasis-green",
    name: "Oasis Green",
    gradientClass: "from-[#111613] to-[#0a0d0b]",
    accentColor: "text-[#b4dbc5] border-[#b4dbc5]"
  }
};

export function getThemeConfig(themeId: ThemeId): ThemeConfig {
  return THEMES[themeId] || THEMES["fennec-dark"];
}

export function getAllThemes(): ThemeConfig[] {
  return Object.values(THEMES);
}

export function getNextTheme(currentTheme: ThemeId): ThemeId {
  const themeIds = Object.keys(THEMES) as ThemeId[];
  const currentIndex = themeIds.indexOf(currentTheme);
  const nextIndex = (currentIndex + 1) % themeIds.length;
  return themeIds[nextIndex];
}

export function getThemeGradient(themeId: ThemeId): string {
  return getThemeConfig(themeId).gradientClass;
}

export function getThemeAccentColor(themeId: ThemeId): string {
  return getThemeConfig(themeId).accentColor;
}
