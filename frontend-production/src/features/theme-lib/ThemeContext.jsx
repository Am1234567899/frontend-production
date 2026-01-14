import { createContext, useContext, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setMode,
  toggleMode,
  setColorScheme,
  setFontFamily,
  setTextSize,
  initializeTheme,
} from "./themeSlice";
import { colorSchemes, getColorScheme } from "./colors";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const dispatch = useDispatch();

  // Read all theme state from Redux
  const { mode, colorScheme, fontFamily, textSize, theme } = useSelector(
    (state) => state.theme
  );

  // Initialize theme on mount (apply CSS variables)
  useEffect(() => {
    dispatch(initializeTheme());
  }, [dispatch]);

  // Toggle theme mode (for backward compatibility)
  const toggleTheme = () => {
    dispatch(toggleMode());
  };

  // Change color scheme (for backward compatibility)
  const changeColorScheme = (scheme) => {
    if (colorSchemes[scheme]) {
      dispatch(setColorScheme(scheme));
    }
  };

  // Get current colors based on mode and color scheme
  const colors = useMemo(() => {
    return getColorScheme(colorScheme, mode);
  }, [colorScheme, mode]);

  // Get color scheme metadata for UI
  const colorSchemeInfo = useMemo(() => {
    return colorSchemes[colorScheme] || colorSchemes.orange;
  }, [colorScheme]);

  const value = {
    // Full theme object with all properties
    theme,

    // Light/Dark mode (backward compatible naming)
    mode,
    setTheme: (newMode) => dispatch(setMode(newMode)),
    setMode: (newMode) => dispatch(setMode(newMode)),
    toggleTheme,
    isDark: mode === "dark",

    // Color scheme
    colorScheme,
    setColorScheme: changeColorScheme,
    colors,
    colorSchemeInfo,

    // Font settings
    fontFamily,
    setFontFamily: (font) => dispatch(setFontFamily(font)),

    // Text size settings
    textSize,
    setTextSize: (size) => dispatch(setTextSize(size)),

    // Available options
    availableColorSchemes: Object.keys(colorSchemes),
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
