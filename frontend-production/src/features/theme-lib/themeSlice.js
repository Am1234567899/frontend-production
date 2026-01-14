import { createSlice } from "@reduxjs/toolkit";
import { getTheme, getColorScheme } from "./colors";
import {
  fontFamilies,
  textSizes,
  parseTextSize,
  TEXT_SIZE_DEFAULT,
} from "./fonts";


//  * Get initial theme mode respecting system preference

const getInitialMode = () => {
  const saved = localStorage.getItem("themeMode");
  if (saved) return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const getInitialColorScheme = () => {
  return localStorage.getItem("colorScheme") || "orange";
};

const getInitialTextSize = () => {
  const stored = localStorage.getItem("textSize");
  if (!stored) return TEXT_SIZE_DEFAULT;
  return parseTextSize(stored);
};

const initialState = {
  mode: getInitialMode(),
  colorScheme: getInitialColorScheme(),
  fontFamily: localStorage.getItem("fontFamily") || "inter",
  textSize: getInitialTextSize(),
  // Computed theme object containing all theme properties
  theme: getTheme(getInitialMode(), getInitialColorScheme()),
};


// Apply theme preferences to DOM (CSS variables and classes)

export const applyThemeToDOM = (state) => {
  const root = document.documentElement;
  const theme = state.theme;

  // Apply light/dark mode class
  root.classList.remove("light", "dark");
  root.classList.add(state.mode);

  // ============ Color Scheme Variables ============
  root.style.setProperty("--main-color", theme.main_color);
  root.style.setProperty("--medium-color", theme.medium_color);
  root.style.setProperty("--background-color", theme.background_color);
  root.style.setProperty("--hover-color", theme.hover_color);
  root.style.setProperty("--light-color", theme.light_color);

  // ============ Background Color Variables ============
  root.style.setProperty("--page-background", theme.page_background);
  root.style.setProperty("--content-area-background", theme.content_area_background);
  root.style.setProperty("--section-title-background", theme.section_title_background);
  root.style.setProperty("--form-table-header-background", theme.form_table_header_background);
  root.style.setProperty("--text-field-background", theme.text_field_background);
  root.style.setProperty("--listentries-selected-hover-background", theme.listentries_selected_hover_background);
  root.style.setProperty("--popup-background-color", theme.popup_background_color);

  // ============ Text Color Variables ============
  root.style.setProperty("--primary-text-color", theme.primary_text_color);
  root.style.setProperty("--secondary-text-color", theme.secondary_text_color);
  root.style.setProperty("--text-field-default-color", theme.text_field_default_color);
  root.style.setProperty("--error-text-color", theme.error_text_color);
  root.style.setProperty("--error-color-2", theme.error_color_2);

  // ============ Border Color Variables ============
  root.style.setProperty("--stroke", theme.stroke);
  root.style.setProperty("--stroke-without-width-value", theme.stroke_without_width_value);
  root.style.setProperty("--dropdown-stroke", theme.dropdown_stroke);
  root.style.setProperty("--dropdown-stroke-without-width-value", theme.dropdown_stroke_without_width_value);
  root.style.setProperty("--setting-page-card-stroke", theme.setting_page_card_stroke);
  root.style.setProperty("--setting-page-card-stroke-without-width-value", theme.setting_page_card_stroke_without_width_value);

  // ============ Navigation Variables ============
  root.style.setProperty("--left-navigation-text-color", theme.left_navigation_text_color);
  root.style.setProperty("--left-navigation-icon-color", theme.left_navigation_icon_color);
  root.style.setProperty("--create-page-title-background", theme.create_page_title_background);

  // ============ Color Palette Variables ============
  if (theme.palette) {
    Object.entries(theme.palette).forEach(([shade, value]) => {
      root.style.setProperty(`--palette-${shade}`, value);
    });
  }

  // ============ Legacy Variable Names (for backward compatibility) ============
  root.style.setProperty("--color-accent", theme.main_color);
  root.style.setProperty("--color-accent-light", theme.background_color);
  root.style.setProperty("--color-accent-medium", theme.medium_color);
  root.style.setProperty("--color-accent-hover", theme.hover_color);

  // ============ Font Family ============
  const font = fontFamilies[state.fontFamily] || fontFamilies.inter;
  root.style.setProperty("--font-family-base", font.fontFamily);
  root.classList.remove("font-inter", "font-public");
  root.classList.add(font.value);

  // ============ Text Size ============
  let sizeValue;
  if (typeof state.textSize === "number") {
    sizeValue = `${state.textSize}px`;
  } else if (textSizes[state.textSize]) {
    sizeValue = textSizes[state.textSize].value;
  } else {
    sizeValue = `${TEXT_SIZE_DEFAULT}px`;
  }
  root.style.setProperty("--text-size-base", sizeValue);
};

//  * Compute theme object from mode and colorScheme
const computeTheme = (mode, colorScheme) => {
  return getTheme(mode, colorScheme);
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setMode: (state, action) => {
      state.mode = action.payload;
      state.theme = computeTheme(state.mode, state.colorScheme);
      localStorage.setItem("themeMode", action.payload);
      applyThemeToDOM(state);
    },
    toggleMode: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      state.theme = computeTheme(state.mode, state.colorScheme);
      localStorage.setItem("themeMode", state.mode);
      applyThemeToDOM(state);
    },
    setColorScheme: (state, action) => {
      state.colorScheme = action.payload;
      state.theme = computeTheme(state.mode, state.colorScheme);
      localStorage.setItem("colorScheme", action.payload);
      applyThemeToDOM(state);
    },
    setFontFamily: (state, action) => {
      state.fontFamily = action.payload;
      localStorage.setItem("fontFamily", action.payload);
      applyThemeToDOM(state);
    },
    setTextSize: (state, action) => {
      const payload = action.payload;
      // Handle numeric pixel value (from slider)
      if (typeof payload === "number") {
        state.textSize = payload;
        localStorage.setItem("textSize", payload.toString());
      } else {
        // Handle string (named key or pixel string)
        state.textSize = parseTextSize(payload);
        localStorage.setItem("textSize", state.textSize.toString());
      }
      applyThemeToDOM(state);
    },
    initializeTheme: (state) => {
      state.theme = computeTheme(state.mode, state.colorScheme);
      applyThemeToDOM(state);
    },
    resetTheme: (state) => {
      state.mode = "light";
      state.colorScheme = "orange";
      state.fontFamily = "inter";
      state.textSize = TEXT_SIZE_DEFAULT;
      state.theme = computeTheme("light", "orange");

      // Clear localStorage
      localStorage.removeItem("themeMode");
      localStorage.removeItem("colorScheme");
      localStorage.removeItem("fontFamily");
      localStorage.removeItem("textSize");

      applyThemeToDOM(state);
    },
  },
});

export const {
  setMode,
  toggleMode,
  setColorScheme,
  setFontFamily,
  setTextSize,
  initializeTheme,
  resetTheme,
} = themeSlice.actions;

export default themeSlice.reducer;
