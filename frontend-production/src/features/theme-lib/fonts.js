/**
 * Font Family and Text Size Configuration
 * Used by the theme system for typography customization
 */

// Numeric text size constants for slider
export const TEXT_SIZE_MIN = 10;
export const TEXT_SIZE_MAX = 18;
export const TEXT_SIZE_DEFAULT = 14;

export const fontFamilies = {
  inter: {
    key: "inter",
    name: "Inter",
    value: "font-inter",
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  public_sans: {
    key: "public_sans",
    name: "Public Sans",
    value: "font-public",
    fontFamily: "'Public Sans', system-ui, sans-serif",
  },
  dm_sans: {
    key: "dm_sans",
    name: "DM Sans",
    value: "font-dm",
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  nunito_sans: {
    key: "nunito_sans",
    name: "Nunito Sans",
    value: "font-nunito",
    fontFamily: "'Nunito Sans', system-ui, sans-serif",
  },
};

export const textSizes = {
  small: {
    key: "small",
    name: "Small",
    value: "12px",
  },
  medium: {
    key: "medium",
    name: "Medium",
    value: "13px",
  },
  large: {
    key: "large",
    name: "Large",
    value: "14px",
  },
};

/**
 * Get font family options for dropdown
 */
export const getFontFamilyOptions = () => {
  return Object.entries(fontFamilies).map(([key, font]) => ({
    label: font.name,
    value: key,
  }));
};

/**
 * Get text size options for dropdown
 */
export const getTextSizeOptions = () => {
  return Object.entries(textSizes).map(([key, size]) => ({
    label: size.name,
    value: key,
  }));
};

/**
 * Parse stored text size to number (handles both "14px", "14", "medium" formats)
 */
export const parseTextSize = (stored) => {
  if (typeof stored === "number") return stored;
  if (typeof stored === "string") {
    // Check if it's a named size key
    if (textSizes[stored]) {
      return parseInt(textSizes[stored].value, 10);
    }
    // Parse pixel value (e.g., "14px" or "14")
    const num = parseInt(stored, 10);
    if (!isNaN(num) && num >= TEXT_SIZE_MIN && num <= TEXT_SIZE_MAX) {
      return num;
    }
  }
  return TEXT_SIZE_DEFAULT;
};

export default { fontFamilies, textSizes };
