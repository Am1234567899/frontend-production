/**
 * Theme Library - Central export
 * Provides theme configuration, color schemes, and theme components
 */

// Color schemes (Orange, Purple) and full theme configuration
export {
  colorSchemes,
  getColorScheme,
  getColorSchemeKeys,
  getColorSchemeOptions,
  themeConfig,
  getTheme,
} from "./colors";

// Legacy theme configuration (getThemeConfig only)
export { getThemeConfig } from "./themeConfig";

// Font and text size configuration
export {
  fontFamilies,
  textSizes,
  getFontFamilyOptions,
  getTextSizeOptions,
  TEXT_SIZE_MIN,
  TEXT_SIZE_MAX,
  TEXT_SIZE_DEFAULT,
  parseTextSize,
} from "./fonts";

// Redux slice for theme state
export {
  default as themeReducer,
  setMode,
  toggleMode,
  setColorScheme,
  setFontFamily,
  setTextSize,
  initializeTheme,
  applyThemeToDOM,
} from "./themeSlice";

// React Context for theme
export { ThemeProvider, useTheme } from "./ThemeContext";

// UI Components
export { default as PreferencesDropdown } from "./PreferencesDropdown";
export { default as TextSizeSlider } from "./TextSizeSlider";
