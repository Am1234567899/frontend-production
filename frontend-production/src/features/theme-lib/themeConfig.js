/**
 * Theme Configuration
 * Defines background colors, text colors, borders, and shadows for Light and Dark modes
 * Based on theme.md documentation
 */

export const themeConfig = {
  light: {
    name: "light",
    background_color: {
      page_background: "#F1F5F9",
      content_area_background: "#FFFFFF",
      section_title_background: "#F5F5F6",
      form_table_header_background: "#FCFCFD",
      text_field_background: "#FFFFFF",
      listentries_selected_hover_background: "#F7F7F7",
      popup_background_color: "rgba(0, 0, 0, 0.5)",
      sidebar_background: "#FFFFFF",
      header_background: "#FFFFFF",
    },
    text_color: {
      primary_text_color: "#1C252E",
      secondary_text_color: "#5C6268",
      text_field_default_color: "#717171",
      error_text_color: "#F35B5B",
      error_color_2: "#B71D18",
      placeholder_color: "#9CA3AF",
    },
    border_color: {
      stroke: "0.5px solid #D4D4D5",
      stroke_color: "#D4D4D5",
      dropdown_stroke: "0.5px solid #D7D7D8",
      dropdown_stroke_color: "#D7D7D8",
      divider_color: "#E5E7EB",
    },
    boxShadow: {
      card_shadow:
        "inset 0 0 0 1px rgba(212, 212, 213, 0.7), 0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.06)",
      popup_shadow:
        "0px 1px 1px 0px rgba(0, 0, 0, 0.04), 0px 6px 24px 0px rgba(0, 0, 0, 0.11), 0px 9px 48px 0px rgba(0, 0, 0, 0.09)",
      dropdown_shadow:
        "0px 1px 1px 0px rgba(0, 0, 0, 0.04), 0px 3px 9px 0px rgba(0, 0, 0, 0.04), 0px 6px 18px 0px rgba(0, 0, 0, 0.02)",
      list_entries_hover_shadow:
        "0px -3px 4px 0px rgba(0, 0, 0, 0.07), 0px 3px 4px 0px rgba(0, 0, 0, 0.07)",
      island_shadow:
        "0 -2px 6px 0 rgba(0, 0, 0, 0.05), 0 2px 6px 0 rgba(0, 0, 0, 0.05)",
    },
    gradient: {
      sidebar_gradient:
        "linear-gradient(197.68deg, #F6FCFD 7.28%, #FFFFFF 13.49%, #FFFFFF 51.04%, #FFFFFF 88.54%, #FFF7F5 94.53%)",
      navbar_gradient:
        "linear-gradient(0deg, #FFFFFF, #FFFFFF), linear-gradient(269.7deg, rgba(255, 255, 255, 0.3) 66.27%, rgba(255, 255, 255, 0.738314) 90.31%, #FEF8F6 100%)",
      content_gradient:
        "linear-gradient(135deg, #fefdfb, #fdfbf8, #fcf9f5)",
    },
  },
  dark: {
    name: "dark",
    background_color: {
      page_background: "#121212",
      content_area_background: "#1E1E1E",
      section_title_background: "#1C1C1C",
      form_table_header_background: "#1E1E1E",
      text_field_background: "#17181A",
      listentries_selected_hover_background: "#252525",
      popup_background_color: "rgba(255, 255, 255, 0.1)",
      sidebar_background: "#1E1E1E",
      header_background: "#1E1E1E",
    },
    text_color: {
      primary_text_color: "#E3E4E4",
      secondary_text_color: "#949595",
      text_field_default_color: "#949595",
      error_text_color: "#F35B5B",
      error_color_2: "#F87171",
      placeholder_color: "#6B7280",
    },
    border_color: {
      stroke: "0.5px solid #2C2E32",
      stroke_color: "#2C2E32",
      dropdown_stroke: "0.5px solid #3F3736",
      dropdown_stroke_color: "#3F3736",
      divider_color: "#374151",
    },
    boxShadow: {
      card_shadow:
        "inset 0 0 0 0.5px rgba(255, 255, 255, 0.04), 0 6px 20px rgba(0, 0, 0, 0.45)",
      popup_shadow:
        "0px 1px 1px 0px rgba(255, 255, 255, 0.02), 0px 6px 24px 0px rgba(0, 0, 0, 0.4), 0px 9px 48px 0px rgba(0, 0, 0, 0.35)",
      dropdown_shadow:
        "0px 1px 1px 0px rgba(255, 255, 255, 0.02), 0px 3px 9px 0px rgba(0, 0, 0, 0.3), 0px 6px 18px 0px rgba(0, 0, 0, 0.2)",
      list_entries_hover_shadow:
        "0px -3px 4px 0px rgba(255, 255, 255, 0.03), 0px 3px 4px 0px rgba(255, 255, 255, 0.03)",
      island_shadow:
        "0 -2px 6px 0 rgba(255, 255, 255, 0.02), 0 2px 6px 0 rgba(255, 255, 255, 0.02)",
    },
    gradient: {
      sidebar_gradient:
        "linear-gradient(197.68deg, #1E1E1E 7.28%, #1E1E1E 51.04%, #1E1E1E 94.53%)",
      navbar_gradient: "linear-gradient(0deg, #1E1E1E, #1E1E1E)",
      content_gradient: "#1E1E1E",
    },
  },
};

/**
 * Get theme configuration by mode
 * @param {string} mode - 'light' or 'dark'
 * @returns {object} Theme configuration object
 */
export const getThemeConfig = (mode) => {
  return themeConfig[mode] || themeConfig.light;
};

export default themeConfig;
