# themeConfigNew - Full Documentation

## Overview

`themeConfigNew` is the centralized theme configuration system for the ERP frontend application. It provides a comprehensive theming solution that supports:
- **Light and Dark modes**
- **Multiple theme variants** (theme1, theme2, theme3)
- **Menu styles** (classic, matched, white)
- **Color schemes** (Purple, Green, Blue, DarkBlue)
- **Typography settings** (fonts, text sizes)
- **Display settings** (zoom levels)

The theme system is designed to provide consistent styling across all components while allowing users to customize their visual experience.

---

## File Locations

| File | Purpose |
|------|---------|
| `src/Services/theme/themeConfigNew.js` | Main theme configuration export |
| `src/Services/theme/light/theme1/ClassicClassic.js` | Light theme1 classic sidebar + classic colors |
| `src/Services/theme/light/theme1/ClassicMatched.js` | Light theme1 classic sidebar + matched colors |
| `src/Services/theme/light/theme1/WhiteClassic.js` | Light theme1 white sidebar + classic colors |
| `src/Services/theme/light/theme1/WhiteMatched.js` | Light theme1 white sidebar + matched colors |
| `src/Services/theme/light/theme1/color.js` | Light theme1 color definitions |
| `src/Services/theme/dark/theme1/Classic.js` | Dark theme1 classic configuration |
| `src/Services/theme/dark/theme1/Matched.js` | Dark theme1 matched configuration |
| `src/Services/theme/dark/theme1/color.js` | Dark theme1 color definitions |
| `src/Services/theme/dark/theme2/Classic.js` | Dark theme2 classic configuration |
| `src/Services/theme/dark/theme2/Matched.js` | Dark theme2 matched configuration |
| `src/Services/theme/dark/theme2/color.js` | Dark theme2 color definitions |
| `src/Services/theme/dark/theme3/Classic.js` | Dark theme3 classic configuration |
| `src/Services/theme/dark/theme3/Matched.js` | Dark theme3 matched configuration |
| `src/Services/theme/dark/theme3/color.js` | Dark theme3 color definitions |

---

## Theme Architecture

### Hierarchy Structure

```
themeConfigNew
├── light
│   └── theme1
│       ├── classic
│       │   ├── classic ─────────── Gray sidebar with neutral colors
│       │   └── matched
│       │       ├── purpleColor ─── Purple accent (#6A75D1)
│       │       ├── greenColor ──── Green accent (#00A76F)
│       │       ├── blueColor ───── Blue accent (#4A88FF)
│       │       └── darkBlueColor ─ Dark Blue accent (#2B65B2)
│       └── white
│           ├── classic ─────────── White sidebar with neutral colors
│           └── matched
│               ├── purpleColor
│               ├── greenColor
│               ├── blueColor
│               └── darkBlueColor
│
├── dark
│   ├── theme1
│   │   ├── classic ─────────────── Dark theme variant 1 classic
│   │   └── matched
│   │       ├── purpleColor
│   │       ├── greenColor
│   │       ├── blueColor
│   │       └── darkBlueColor
│   ├── theme2
│   │   ├── classic ─────────────── Dark theme variant 2 classic
│   │   └── matched (same color options)
│   └── theme3
│       ├── classic ─────────────── Dark theme variant 3 classic
│       └── matched (same color options)
│
├── font ────────────────────────── Typography family options
├── textSize ────────────────────── Font size options
├── zoomSize ────────────────────── Display zoom options
└── colors ──────────────────────── Static color definitions
```

### Theme Selection Path

To access a specific theme configuration, follow this path pattern:

**Light Mode:**
```javascript
themeConfigNew.light.theme1.classic.classic        // Gray classic
themeConfigNew.light.theme1.classic.matched.purpleColor  // Purple accent
themeConfigNew.light.theme1.white.classic          // White classic
themeConfigNew.light.theme1.white.matched.greenColor     // Green accent
```

**Dark Mode:**
```javascript
themeConfigNew.dark.theme1.classic                 // Theme1 dark classic
themeConfigNew.dark.theme1.matched.blueColor       // Theme1 blue accent
themeConfigNew.dark.theme2.classic                 // Theme2 dark classic
themeConfigNew.dark.theme3.matched.darkBlueColor   // Theme3 dark blue accent
```

---

## Theme Property Reference

### Background Color Properties

| Property | Light Mode | Dark Mode | Usage |
|----------|------------|-----------|-------|
| `page_background` | `#F5F5F6` | `#090910` | Top navigation, left navigation, page background |
| `content_area_background` | `#FAFAFA` | `#101010` | Main content area background |
| `section_title_background` | `#F5F5F6` | `#090910` | ListView table header, form category titles |
| `form_table_header_background` | `#FCFCFD` | `#101010` | One-to-many, many-to-many table headers |
| `text_field_background` | `#FFFFFF` | `#17181A` | Filter, refresh, dropdowns, popup backgrounds |
| `listentries_selected_hover_background` | `#F7F7F7` | `#13131A` | ListView row selection highlight |
| `popup_background_color` | `#000000` | `#FFFFFF` | Popup overlay color |
| `login_right_section_background` | gradient | gradient | Login page right section |
| `login_left_section_background` | gradient | gradient | Login page left section |

### Text Color Properties

| Property | Light Mode | Dark Mode | Usage |
|----------|------------|-----------|-------|
| `primary_text_color` | `#1C252E` | `#E3E4E4` | Standard text throughout the application |
| `secondary_text_color` | `#5C6268` | `#949595` | Titles, headings, important secondary text |
| `text_field_default_color` | `#717171` | `#949595` | Placeholder text in input fields |
| `error_text_color` | `#F35B5B` | `#F35B5B` | Error messages (same for both modes) |
| `error_color_2` | `#B71D18` | `#B71D18` | Alternative error color |
| `login_button_text_color` | `#FFFFFF` | `#1C252E` | Login button text |

### Border Color Properties

| Property | Light Mode | Dark Mode | Usage |
|----------|------------|-----------|-------|
| `stroke` | `0.5px solid #D4D4D5` | `0.5px solid #2C2E32` | Placeholder, textField borders |
| `stroke_without_width_value` | `#D4D4D5` | `#2C2E32` | When you need only the color value |
| `dropdown_stroke` | `0.5px solid #D7D7D8` | `0.5px solid #3F3736` | Dropdown borders only |
| `dropdown_stroke_without_width_value` | `#D7D7D8` | `#3F3736` | Dropdown color value only |
| `setting_page_card_stroke` | `0.5px solid #F4F3F3` | `0.5px solid #F4F3F3` | Settings page card borders |
| `setting_page_card_stroke_without_width_value` | `#F4F3F3` | `#F4F3F3` | Settings card color only |

### Box Shadow Properties

| Property | Light Mode Value | Dark Mode Value | Usage |
|----------|------------------|-----------------|-------|
| `onboarding_pages_form_shadow` | `-4px -5px 5px 0px rgba(0, 0, 0, 0.05), 4px 5px 5px 0px rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.05)` variant | Login, signup, forgot password forms |
| `list_entries_hover_shadow` | `0px -3px 4px 0px rgba(0, 0, 0, 0.07), 0px 3px 4px 0px rgba(0, 0, 0, 0.07)` | `rgba(255, 255, 255, 0.07)` variant | ListView row hover effect |
| `dropDown_shadow` | `0px 1px 1px 0px rgba(0, 0, 0, 0.04), 0px 3px 9px 0px rgba(0, 0, 0, 0.04), 0px 6px 18px 0px rgba(0, 0, 0, 0.02)` | `rgba(255, 255, 255, ...)` variant | Dropdown menu shadows |
| `popup_shadow` | `0px 1px 1px 0px rgba(0, 0, 0, 0.04), 0px 6px 24px 0px rgba(0, 0, 0, 0.11), 0px 9px 48px 0px rgba(0, 0, 0, 0.09)` | `rgba(255, 255, 255, ...)` variant | Modals, search popup |
| `spot_light_search_shadow` | `-6px -3px 15px 0px rgba(0, 0, 0, 0.15), 9px 10px 23px 0px rgba(0, 0, 0, 0.15)` | `rgba(255, 255, 255, 0.15)` variant | Spotlight search component |
| `island_shadow` | `0 -2px 6px 0 rgba(0, 0, 0, 0.05), 0 2px 6px 0 rgba(0, 0, 0, 0.05)` | `rgba(255, 255, 255, 0.05)` variant | Island UI elements |

---

## UI Component Styles

### Sidebar Gradient

```javascript
sidebar_gradient: {
  background_sidebar: "linear-gradient(197.68deg, #F6FCFD 7.28%, #FFFFFF 13.49%, #FFFFFF 51.04%, #FFFFFF 88.54%, #FFF7F5 94.53%)",
  border_right_sidebar: "1px solid #EDEDED"
}
```

### Navbar Background

```javascript
navbar_bg: {
  bg_nav: "linear-gradient(0deg, #FFFFFF, #FFFFFF), linear-gradient(269.7deg, rgba(255, 255, 255, 0.3) 66.27%, rgba(255, 255, 255, 0.738314) 90.31%, #FEF8F6 100%), linear-gradient(89.7deg, rgba(255, 255, 255, 0) 66.29%, rgba(255, 255, 255, 0.754548) 86.65%, #F7FBFD 100%)"
}
```

### Profile Drawer

```javascript
profileDrawer: {
  profileDrawer_bg: "linear-gradient(198.64deg, #F6FCFD 6.43%, #FFFFFF 13.46%, #FFFFFF 50%, #FFFFFF 83.32%, #FFF7F5 94.85%)",
  profileDrawer_box_shadow: "-4px 0px 50px 0px rgba(0, 0, 0, 0.15)"
}
```

### Settings Drawer

```javascript
settingDrawer: {
  box_shadow: "-4px 0px 50px 0px rgba(0, 0, 0, 0.15)",
  backdrop_filter: "blur(2px)",
  background_setting: "linear-gradient(199deg, #F6FCFD 6.43%, #FFF 13.46%, #FFF 50%, #FFF 83.32%, #FFF7F5 94.85%)"
}
```

### Sidebar Children (Submenu Popup)

```javascript
sidebar_children: {
  box_shadow: "3px 3px 11px 0px rgba(0, 0, 0, 0.15), -3px -1px 11px 0px rgba(0, 0, 0, 0.15)",
  backdrop_blur: "blur(60px)",
  bg_color: "linear-gradient(202.85deg, rgba(246, 252, 253, 0.7) 10.76%, rgba(255, 255, 255, 0.7) 15.7%, rgba(255, 255, 255, 0.7) 50.12%, rgba(255, 255, 255, 0.7) 80.61%, rgba(255, 247, 245, 0.7) 89.04%)"
}
```

### Background Image

```javascript
background_image: {
  linear_gradient: "linear-gradient(199deg, #F6FCFD 6.43%, #FFF 13.46%, #FFF 50%, #FFF 83.32%, #FFF7F5 94.85%)",
  linear_gradient_class: "linear_gradient_class_light",
  box_shadow: "-4px 0px 50px 0px rgba(0, 0, 0, 0.15)",
  box_shadow_class: "box_shadow_class_dark",
  backdrop_filter: "",
  backdrop_filter_class: "backdrop_filter_class_light"
}
```

### Page Images

```javascript
page_image: {
  login: "lightlogin",      // or "darklogin" in dark mode
  signup: "lightsignup",    // or "darksignup" in dark mode
  forget: "lightforget",    // or "darkforget" in dark mode
  verifyemail: "lightverifyemail"  // or "darkverifyemail" in dark mode
}
```

---

## Color Schemes

### Available Color Options

| Color Scheme | Main Color | Medium Color | Background (Light) | Background (Dark) |
|--------------|------------|--------------|-------------------|-------------------|
| **Purple** | `#6A75D1` | `#BFC5F0` | `#EEF0FF` | `#1E1F3D` |
| **Green** | `#00A76F` | `#A0DDC9` | `#EBF8F4` | `#142428` |
| **Blue** | `#4A88FF` | `#B7CFFF` | `#EDF3FF` | `#152031` |
| **DarkBlue** | `#2B65B2` | `#AAC1E0` | `#EAF0F7` | `#142232` |

### Color Properties (Per Color Scheme)

Each matched color scheme includes these properties:

```javascript
{
  name: "Purple",                              // Display name
  main_color: "#6A75D1",                       // Primary accent color
  medium_color: "#BFC5F0",                     // Medium shade for highlights
  background_color: "#EEF0FF",                 // Light background tint
  left_navigation_text_color: "#1C252E",       // Sidebar text color
  left_navigation_icon_color: "#5C6268",       // Sidebar icon color
  create_page_title_background: "#EEF0FF",     // Create form title background
  selected_add_icon_hover_background_color: "#FFFFFF",  // Add icon hover
  action_button_hover_background_color: "#5764CB",      // Action button hover

  // Button specific (in color.js files)
  tab_button_hover_background_color: "#E0E4FF",
  selected_tab_button_stroke: "#6A75D1",
  tab_button_selected_hover_text_color: "#6A75D1",
  dropdown_list_text_hover_color: "#6A75D1",
  selected_application_text_icon_color: "#6A75D1",
  selected_module_text_icon_color: "#FFFFFF"
}
```

### Static Colors (themeConfigNew.colors)

These colors are always available regardless of theme selection:

```javascript
themeConfigNew.colors: {
  light: {
    purpleColor: { /* color properties */ },
    greenColor: { /* color properties */ },
    blueColor: { /* color properties */ },
    darkBlueColor: { /* color properties */ }
  },
  dark: {
    purpleColor: { /* color properties */ },
    greenColor: { /* color properties */ },
    blueColor: { /* color properties */ },
    darkBlueColor: { /* color properties */ }
  }
}
```

---

## Typography Configuration

### Font Families

| Key | Display Name | CSS Class |
|-----|--------------|-----------|
| `inter` | Inter | `font-inter` |
| `public_sans` | Public Sans | `font-public` |

```javascript
themeConfigNew.font: {
  inter: {
    name: "Inter",
    value: "font-inter"
  },
  public_sans: {
    name: "Public Sans",
    value: "font-public"
  }
}
```

### Text Sizes

| Key | Display Name | Value |
|-----|--------------|-------|
| `textSmall` | Text Small | 12px |
| `textMedium` | Text Medium | 13px |
| `textLarge` | Text Large | 14px |

```javascript
themeConfigNew.textSize: {
  textSmall: {
    name: "Text Small",
    value: "12px"
  },
  textMedium: {
    name: "Text Medium",
    value: "13px"
  },
  textLarge: {
    name: "Text Large",
    value: "14px"
  }
}
```

### Zoom Levels

| Key | Display Name | Value |
|-----|--------------|-------|
| `compact` | Compact | 90% |
| `medium` | Medium | 100% |
| `expanded` | Expanded | 110% |

```javascript
themeConfigNew.zoomSize: {
  compact: {
    name: "Compact",
    value: 90
  },
  medium: {
    name: "Medium",
    value: 100
  },
  expanded: {
    name: "Expanded",
    value: 110
  }
}
```

---

## Usage Examples

### Accessing Theme from Redux Store

```javascript
import { useSelector } from 'react-redux';

const MyComponent = () => {
  const { font, theme, textSize, colors, menuUIColor } = useSelector(
    (state) => state.themenew
  );

  // theme contains the current theme configuration
  // colors contains the current color scheme
  // font contains the selected font family
  // textSize contains the selected text size
  // menuUIColor contains the menu UI color settings
};
```

### Applying Background Colors

```javascript
<div
  style={{
    backgroundColor: theme.background_color.page_background
  }}
>
  Page Content
</div>

<div
  style={{
    backgroundColor: theme.background_color.content_area_background
  }}
>
  Content Area
</div>
```

### Applying Text Colors

```javascript
<h1
  style={{
    color: theme.text_color.primary_text_color
  }}
>
  Main Title
</h1>

<p
  style={{
    color: theme.text_color.secondary_text_color
  }}
>
  Subtitle or description
</p>

<span
  style={{
    color: theme.text_color.error_text_color
  }}
>
  Error message
</span>
```

### Applying Borders

```javascript
<input
  style={{
    border: theme.border_color.stroke
  }}
/>

// Or when you need just the color:
<div
  style={{
    borderBottom: `1px solid ${theme.border_color.stroke_without_width_value}`
  }}
/>
```

### Applying Box Shadows

```javascript
<div
  style={{
    boxShadow: theme.boxShadow.popup_shadow
  }}
>
  Modal Content
</div>

<tr
  style={{
    boxShadow: isHovered ? theme.boxShadow.list_entries_hover_shadow : 'none'
  }}
>
  List Row
</tr>
```

### Using Color Scheme Properties

```javascript
// Using the current selected color
<button
  style={{
    backgroundColor: colors.main_color,
    color: '#FFFFFF'
  }}
>
  Primary Button
</button>

// Using hover background
<button
  style={{
    backgroundColor: isHovered
      ? colors.action_button_hover_background_color
      : colors.main_color
  }}
>
  Hover Button
</button>
```

### Applying Font Settings

```javascript
<div className={font.value}>
  {/* Content will use the selected font */}
</div>

<p
  style={{
    fontSize: textSize.value
  }}
>
  Text with dynamic size
</p>
```

### Complete Component Example

```javascript
import { useSelector } from 'react-redux';

const ThemedCard = ({ title, description, children }) => {
  const { theme, colors, font, textSize } = useSelector(
    (state) => state.themenew
  );

  return (
    <div
      className={font.value}
      style={{
        backgroundColor: theme.background_color.content_area_background,
        border: theme.border_color.stroke,
        boxShadow: theme.boxShadow.dropDown_shadow,
        borderRadius: '8px',
        padding: '16px',
        fontSize: textSize.value
      }}
    >
      <h2
        style={{
          color: theme.text_color.primary_text_color,
          borderBottom: `2px solid ${colors.main_color}`
        }}
      >
        {title}
      </h2>
      <p
        style={{
          color: theme.text_color.secondary_text_color
        }}
      >
        {description}
      </p>
      {children}
    </div>
  );
};

export default ThemedCard;
```

---

## How to Extend the Theme System

### Adding a New Color Scheme

1. **Add color definition to color.js files:**

```javascript
// src/Services/theme/light/theme1/color.js
export const lightTheme1Colors = {
  // ... existing colors
  orangeColor: {
    name: "Orange",
    main_color: "#FF6B35",
    medium_color: "#FFB094",
    background_color: "#FFF5F0",
    left_navigation_text_color: "#1C252E",
    left_navigation_icon_color: "#5C6268",
    create_page_title_background: "#FFF5F0",
    selected_add_icon_hover_background_color: "#FFFFFF",
    tab_button_hover_background_color: "#FFE4D9",
    selected_tab_button_stroke: "#FF6B35",
    tab_button_selected_hover_text_color: "#FF6B35",
    dropdown_list_text_hover_color: "#FF6B35",
    selected_application_text_icon_color: "#FF6B35",
    selected_module_text_icon_color: "#FFFFFF",
  }
};
```

2. **Add to matched configuration in themeConfigNew.js:**

```javascript
// In themeConfigNew.js under light.theme1.classic.matched
orangeColor: {
  name: "light",
  ...lightTheme1Classic_Matched,
  colors: {
    ...lightTheme1Colors.orangeColor,
  },
  description: "light → theme1 → classic → matched → orange",
}
```

3. **Add static color definition:**

```javascript
// In themeConfigNew.colors.light
orangeColor: {
  name: "Orange",
  main_color: "#FF6B35",
  medium_color: "#FFB094",
  background_color: "#FFF5F0",
  // ... other properties
}
```

4. **Repeat for dark mode** with appropriate dark-mode colors.

### Adding a New Theme Variant (e.g., theme4)

1. **Create new theme files:**

```
src/Services/theme/dark/theme4/
├── Classic.js
├── Matched.js
└── color.js
```

2. **Define the theme configuration:**

```javascript
// Classic.js
export const darkTheme4Classic = {
  // Copy structure from existing theme and modify colors
  background_color: {
    page_background: "#YOUR_COLOR",
    // ... all other properties
  },
  // ... rest of configuration
};
```

3. **Import and add to themeConfigNew.js:**

```javascript
import { darkTheme4Classic } from "./dark/theme4/Classic";
import { darkTheme4Colors } from "./dark/theme4/color";
import { darkTheme4Matched } from "./dark/theme4/Matched";

// In themeConfigNew.dark
theme4: {
  classic: {
    ...darkTheme4Classic,
    colors: {
      ...darkTheme4Colors.darkTheme4Classic,
    },
    description: "dark → theme4 → classic",
  },
  matched: {
    purpleColor: { /* ... */ },
    greenColor: { /* ... */ },
    blueColor: { /* ... */ },
    darkBlueColor: { /* ... */ },
  },
}
```

### Best Practices

1. **Maintain Consistency:** When adding new colors or themes, ensure all required properties are defined.

2. **Test Both Modes:** Always test new themes in both light and dark modes.

3. **Use Semantic Names:** Color variables should describe their usage, not just their color value.

4. **Update Redux:** Ensure the theme Redux slice can handle new theme paths.

5. **Document Changes:** Update this documentation when adding new themes or colors.

---

## Theme Properties Quick Reference

### Most Commonly Used Properties

| Category | Property Path | Description |
|----------|---------------|-------------|
| Background | `theme.background_color.page_background` | Main page background |
| Background | `theme.background_color.content_area_background` | Content area |
| Background | `theme.background_color.text_field_background` | Input fields |
| Text | `theme.text_color.primary_text_color` | Standard text |
| Text | `theme.text_color.secondary_text_color` | Subtitles |
| Border | `theme.border_color.stroke` | Standard borders |
| Shadow | `theme.boxShadow.popup_shadow` | Modals/popups |
| Shadow | `theme.boxShadow.dropDown_shadow` | Dropdown menus |
| Color | `colors.main_color` | Primary accent |
| Color | `colors.background_color` | Accent background |

---

## Summary

The `themeConfigNew` system provides:

- **Hierarchical theme organization** supporting light/dark modes with multiple variants
- **Comprehensive color schemes** (Purple, Green, Blue, DarkBlue)
- **Complete UI component styling** for sidebar, navbar, drawers, and more
- **Typography controls** with font family and size options
- **Display controls** with zoom level settings
- **Redux integration** for reactive theme changes
- **Extensibility** allowing new colors and themes to be added easily

The theme system ensures visual consistency across the entire ERP application while giving users the flexibility to customize their experience.

---

# Theme Selection & Management Guide

This section explains how themes are selected, managed, and how to create new colors.

---

## Redux Theme State Management

Theme state is managed through Redux using the `themeSliceNew` slice.

### State Structure

**File:** `src/Services/theme/themeSliceNew.js`

```javascript
const initialState = {
  mode: "light",              // "light" or "dark"
  selectedTheme: "theme1",    // "theme1", "theme2", "theme3" (dark mode has more options)
  layoutColor: "classic",     // "classic" or "white" (only for light mode)
  menuUIColor: "classic",     // "classic" or "matched"
  matchedColor: "purpleColor", // "purpleColor", "greenColor", "blueColor", "darkBlueColor"
  font: "font-inter",         // CSS class for font family
  textSize: "12px",           // Font size value
  sidebarOrientation: "vertical", // "vertical", "horizontal", "both"
  colors: { /* current color scheme object */ },
  theme: { /* computed theme configuration */ }
};
```

### Available Redux Actions

| Action | Purpose | Payload |
|--------|---------|---------|
| `toggleMode()` | Switch between light/dark mode | None |
| `setSelectedTheme(theme)` | Select theme variant | `"theme1"`, `"theme2"`, `"theme3"` |
| `setLayoutColor(layout)` | Set sidebar layout (light mode only) | `"classic"`, `"white"` |
| `setMenuUIColor(type)` | Set menu UI style | `"classic"`, `"matched"` |
| `setMatchedColor(color)` | Set accent color | `"purpleColor"`, `"greenColor"`, `"blueColor"`, `"darkBlueColor"` |
| `setFont(font)` | Set font family | `"font-inter"`, `"font-public"` |
| `setTextSize(size)` | Set text size | `"12px"`, `"13px"`, `"14px"` |
| `setSidebarOrientation(orient)` | Set sidebar orientation | `"vertical"`, `"horizontal"`, `"both"` |
| `setColors(colorKey)` | Update colors object | `"purpleColor"`, etc. |

### Theme Computation Logic

The `computeThemeSettings()` function builds the theme object based on current state:

```javascript
const computeThemeSettings = ({
  mode,
  selectedTheme,
  layoutColor,
  menuUIColor,
  matchedColor,
}) => {
  const base = themeConfigNew?.[mode]?.[selectedTheme];
  if (!base) return {};

  if (mode === "light") {
    // Light mode: has layoutColor option (classic/white)
    if (menuUIColor === "classic") {
      return base?.[layoutColor]?.classic || {};
    } else {
      return base?.[layoutColor]?.matched?.[matchedColor] || {};
    }
  }

  // Dark mode: no layoutColor, directly classic or matched
  return menuUIColor === "classic"
    ? base.classic || {}
    : base.matched?.[matchedColor] || {};
};
```

---

## Theme Selection Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           THEME SELECTION FLOW                              │
└─────────────────────────────────────────────────────────────────────────────┘

   ┌─────────────────┐
   │  User Action    │  User clicks setting in Settings Panel
   │  (Settings UI)  │  (src/Components/settingsbar/Settingsbar.jsx)
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │  Dispatch       │  dispatch(setMatchedColor("greenColor"))
   │  Redux Action   │  dispatch(toggleMode())
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │  Reducer        │  themeSliceNew reducer updates state
   │  Updates State  │  (src/Services/theme/themeSliceNew.js)
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │  Compute Theme  │  computeThemeSettings() builds theme object
   │  Settings       │  from themeConfigNew based on state
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │  Redux State    │  state.themenew = {
   │  Updated        │    mode, selectedTheme, theme, colors, ...
   └────────┬────────┘  }
            │
            ▼
   ┌─────────────────┐
   │  Components     │  useSelector((state) => state.themenew)
   │  Re-render      │  Components receive new theme values
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │  UI Updates     │  Inline styles and classNames update
   │  with New Theme │  with new colors, fonts, shadows, etc.
   └─────────────────┘
```

### Theme Path Resolution Examples

**Light Mode + Classic Layout + Classic Menu:**
```
themeConfigNew.light.theme1.classic.classic
```

**Light Mode + White Layout + Matched Purple:**
```
themeConfigNew.light.theme1.white.matched.purpleColor
```

**Dark Mode + Theme2 + Classic Menu:**
```
themeConfigNew.dark.theme2.classic
```

**Dark Mode + Theme3 + Matched Green:**
```
themeConfigNew.dark.theme3.matched.greenColor
```

---

## How to Select Themes (Code Examples)

### Import Required Actions

```javascript
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleMode,
  setSelectedTheme,
  setLayoutColor,
  setMenuUIColor,
  setMatchedColor,
  setFont,
  setTextSize,
  setSidebarOrientation,
  setColors,
} from '../Services/theme/themeSliceNew';
```

### Toggle Light/Dark Mode

```javascript
const ThemeModeToggle = () => {
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.themenew);

  return (
    <button onClick={() => dispatch(toggleMode())}>
      {mode === "light" ? "Switch to Dark" : "Switch to Light"}
    </button>
  );
};
```

### Select Theme Variant (Dark Mode Only)

```javascript
import { darkThemeOptions } from '../Services/theme/options';

const ThemeVariantSelector = () => {
  const dispatch = useDispatch();
  const { mode, selectedTheme } = useSelector((state) => state.themenew);

  // Only show in dark mode (dark has theme1, theme2, theme3)
  if (mode !== "dark") return null;

  return (
    <div>
      {darkThemeOptions.map((theme) => (
        <button
          key={theme}
          onClick={() => dispatch(setSelectedTheme(theme))}
          style={{
            fontWeight: selectedTheme === theme ? "bold" : "normal"
          }}
        >
          {theme}
        </button>
      ))}
    </div>
  );
};
```

### Select Layout Color (Light Mode Only)

```javascript
import { layoutColorsOptions } from '../Services/theme/options';

const LayoutColorSelector = () => {
  const dispatch = useDispatch();
  const { mode, layoutColor } = useSelector((state) => state.themenew);

  // Only show in light mode
  if (mode !== "light") return null;

  return (
    <div>
      {layoutColorsOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => dispatch(setLayoutColor(option.value))}
          style={{
            fontWeight: layoutColor === option.value ? "bold" : "normal"
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
```

### Select Menu UI Style (Classic/Matched)

```javascript
import { menuUIColorOptions } from '../Services/theme/options';

const MenuUISelector = () => {
  const dispatch = useDispatch();
  const { menuUIColor } = useSelector((state) => state.themenew);

  return (
    <div>
      {menuUIColorOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => dispatch(setMenuUIColor(option.value))}
          style={{
            fontWeight: menuUIColor === option.value ? "bold" : "normal"
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
```

### Select Matched Color (When menuUIColor is "matched")

```javascript
import { matchedColorOptions } from '../Services/theme/options';

const MatchedColorSelector = () => {
  const dispatch = useDispatch();
  const { menuUIColor, matchedColor } = useSelector((state) => state.themenew);

  // Only show when matched mode is selected
  if (menuUIColor !== "matched") return null;

  const handleColorSelect = (colorValue) => {
    dispatch(setMatchedColor(colorValue));
    dispatch(setColors(colorValue)); // Also update the colors object
  };

  return (
    <div style={{ display: "flex", gap: "8px" }}>
      {matchedColorOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => handleColorSelect(option.value)}
          style={{
            border: matchedColor === option.value ? "2px solid black" : "1px solid gray",
            padding: "8px",
            borderRadius: "50%"
          }}
        >
          <img src={option.Icon} alt={option.label} width={24} height={24} />
        </button>
      ))}
    </div>
  );
};
```

### Select Font Family

```javascript
import { fontStyleOptions } from '../Services/theme/options';

const FontSelector = () => {
  const dispatch = useDispatch();
  const { font } = useSelector((state) => state.themenew);

  return (
    <select
      value={font}
      onChange={(e) => dispatch(setFont(e.target.value))}
    >
      {fontStyleOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
```

### Select Text Size

```javascript
import { fontSizeOptions } from '../Services/theme/options';

const TextSizeSelector = () => {
  const dispatch = useDispatch();
  const { textSize } = useSelector((state) => state.themenew);

  return (
    <select
      value={textSize}
      onChange={(e) => dispatch(setTextSize(e.target.value))}
    >
      {fontSizeOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};
```

### Select Sidebar Orientation

```javascript
import { sidebarOrientationOptions } from '../Services/theme/options';

const SidebarOrientationSelector = () => {
  const dispatch = useDispatch();
  const { sidebarOrientation } = useSelector((state) => state.themenew);

  return (
    <div>
      {sidebarOrientationOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => dispatch(setSidebarOrientation(option.value))}
          style={{
            fontWeight: sidebarOrientation === option.value ? "bold" : "normal"
          }}
        >
          <option.Icon />
          {option.label}
        </button>
      ))}
    </div>
  );
};
```

### Complete Settings Component Example

```javascript
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleMode,
  setSelectedTheme,
  setLayoutColor,
  setMenuUIColor,
  setMatchedColor,
  setFont,
  setTextSize,
  setColors,
} from '../Services/theme/themeSliceNew';
import {
  darkThemeOptions,
  layoutColorsOptions,
  menuUIColorOptions,
  matchedColorOptions,
  fontStyleOptions,
  fontSizeOptions,
} from '../Services/theme/options';

const ThemeSettings = () => {
  const dispatch = useDispatch();
  const {
    mode,
    selectedTheme,
    layoutColor,
    menuUIColor,
    matchedColor,
    font,
    textSize,
    theme,
  } = useSelector((state) => state.themenew);

  return (
    <div
      style={{
        backgroundColor: theme?.background_color?.content_area_background,
        padding: "20px",
        borderRadius: "8px",
      }}
    >
      <h2 style={{ color: theme?.text_color?.primary_text_color }}>
        Theme Settings
      </h2>

      {/* Mode Toggle */}
      <div>
        <label>Mode: </label>
        <button onClick={() => dispatch(toggleMode())}>
          {mode === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>

      {/* Theme Variant (Dark mode only) */}
      {mode === "dark" && (
        <div>
          <label>Theme Variant: </label>
          {darkThemeOptions.map((t) => (
            <button
              key={t}
              onClick={() => dispatch(setSelectedTheme(t))}
              style={{ fontWeight: selectedTheme === t ? "bold" : "normal" }}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {/* Layout Color (Light mode only) */}
      {mode === "light" && (
        <div>
          <label>Layout: </label>
          {layoutColorsOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => dispatch(setLayoutColor(opt.value))}
              style={{ fontWeight: layoutColor === opt.value ? "bold" : "normal" }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* Menu UI Style */}
      <div>
        <label>Menu Style: </label>
        {menuUIColorOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => dispatch(setMenuUIColor(opt.value))}
            style={{ fontWeight: menuUIColor === opt.value ? "bold" : "normal" }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Matched Colors (when matched mode) */}
      {menuUIColor === "matched" && (
        <div>
          <label>Accent Color: </label>
          {matchedColorOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                dispatch(setMatchedColor(opt.value));
                dispatch(setColors(opt.value));
              }}
              style={{
                border: matchedColor === opt.value ? "3px solid" : "1px solid gray",
                margin: "4px",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* Font */}
      <div>
        <label>Font: </label>
        <select value={font} onChange={(e) => dispatch(setFont(e.target.value))}>
          {fontStyleOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Text Size */}
      <div>
        <label>Text Size: </label>
        <select value={textSize} onChange={(e) => dispatch(setTextSize(e.target.value))}>
          {fontSizeOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ThemeSettings;
```

---

## Creating New Colors - Complete Step-by-Step Guide

Follow these steps to add a new color scheme (e.g., "Orange").

### Step 1: Create Color Icon (Optional)

Add a color icon SVG to `src/assets/colorIcon/`:

```
src/assets/colorIcon/orange.svg
```

### Step 2: Add Color to Light Theme Color File

**File:** `src/Services/theme/light/theme1/color.js`

```javascript
export const lightTheme1Colors = {
  // ... existing colors (purpleColor, greenColor, blueColor, darkBlueColor)

  // Add new orangeColor
  orangeColor: {
    name: "Orange",
    main_color: "#FF6B35",
    medium_color: "#FFB094",
    background_color: "#FFF5F0",
    left_navigation_text_color: "#1C252E",
    left_navigation_icon_color: "#5C6268",
    create_page_title_background: "#FFF5F0",
    selected_add_icon_hover_background_color: "#FFFFFF",
    // Button specific
    tab_button_hover_background_color: "#FFE4D9",
    selected_tab_button_stroke: "#FF6B35",
    tab_button_selected_hover_text_color: "#FF6B35",
    dropdown_list_text_hover_color: "#FF6B35",
    selected_application_text_icon_color: "#FF6B35",
    selected_module_text_icon_color: "#FFFFFF",
  },
};
```

### Step 3: Add Color to Dark Theme Color Files

**File:** `src/Services/theme/dark/theme1/color.js`

```javascript
export const darkTheme1Colors = {
  // ... existing colors

  orangeColor: {
    name: "Orange",
    main_color: "#FF6B35",
    medium_color: "#FFB094",
    background_color: "#2A1810",  // Dark orange-tinted background
    left_navigation_text_color: "#E3E4E4",
    left_navigation_icon_color: "#949595",
    create_page_title_background: "#2A1810",
    selected_add_icon_hover_background_color: "#E3E3E4",
    // Button specific
    tab_button_hover_background_color: "#3D2518",
    selected_tab_button_stroke: "#FF6B35",
    tab_button_selected_hover_text_color: "#FF6B35",
    dropdown_list_text_hover_color: "#FF6B35",
    selected_application_text_icon_color: "#FF6B35",
    selected_module_text_icon_color: "#FFFFFF",
  },
};
```

**Repeat for:** `dark/theme2/color.js` and `dark/theme3/color.js`

### Step 4: Add to Matched Configuration in themeConfigNew.js

**File:** `src/Services/theme/themeConfigNew.js`

Add to Light Mode (under `light.theme1.classic.matched` and `light.theme1.white.matched`):

```javascript
// In light.theme1.classic.matched
orangeColor: {
  name: "light",
  ...lightTheme1Classic_Matched,
  colors: {
    ...lightTheme1Colors.orangeColor,
  },
  description: "light → theme1 → classic → matched → orange",
},

// In light.theme1.white.matched
orangeColor: {
  ...lightTheme1WhiteMatched,
  colors: {
    ...lightTheme1Colors.orangeColor,
  },
  description: "light → theme1 → white → matched → orange",
},
```

Add to Dark Mode (under `dark.theme1.matched`, `dark.theme2.matched`, `dark.theme3.matched`):

```javascript
// In dark.theme1.matched
orangeColor: {
  ...darkTheme1Matched,
  colors: {
    ...darkTheme1Colors?.orangeColor,
  },
  description: "dark → theme1 → matched → orange",
},
```

### Step 5: Add to Static Colors

In `themeConfigNew.js`, add to the `colors` object:

```javascript
colors: {
  light: {
    purpleColor: { /* ... */ },
    greenColor: { /* ... */ },
    blueColor: { /* ... */ },
    darkBlueColor: { /* ... */ },
    // Add new color
    orangeColor: {
      name: "Orange",
      main_color: "#FF6B35",
      medium_color: "#FFB094",
      background_color: "#FFF5F0",
      left_navigation_text_color: "#1C252E",
      left_navigation_icon_color: "#5C6268",
      create_page_title_background: "#FFF5F0",
      selected_add_icon_hover_background_color: "#FFFFFF",
      action_button_hover_background_color: "#E55A2B",
    },
  },
  dark: {
    purpleColor: { /* ... */ },
    greenColor: { /* ... */ },
    blueColor: { /* ... */ },
    darkBlueColor: { /* ... */ },
    // Add new color
    orangeColor: {
      name: "Orange",
      main_color: "#FF6B35",
      medium_color: "#FFB094",
      background_color: "#2A1810",
      left_navigation_text_color: "#E3E4E4",
      left_navigation_icon_color: "#949595",
      create_page_title_background: "#2A1810",
      selected_add_icon_hover_background_color: "#E3E3E4",
      action_button_hover_background_color: "#E55A2B",
    },
  },
}
```

### Step 6: Add to Options for UI Selection

**File:** `src/Services/theme/options.js`

```javascript
import orange from "../../assets/colorIcon/orange.svg";

export const matchedColorOptions = [
  { label: "Purple", id: 1, value: "purpleColor", Icon: purple },
  { label: "Green", id: 3, value: "greenColor", Icon: green },
  { label: "Blue", id: 2, value: "blueColor", Icon: lightBlue },
  { label: "DarkBlue", id: 4, value: "darkBlueColor", Icon: darkBlue },
  // Add new color option
  { label: "Orange", id: 5, value: "orangeColor", Icon: orange },
];
```

### Step 7: Test Your New Color

1. Run the application
2. Open Settings Panel
3. Select "Matched" menu style
4. Click on the new Orange color option
5. Verify colors apply correctly in both Light and Dark modes

### Color Creation Checklist

| Step | File | Action |
|------|------|--------|
| 1 | `assets/colorIcon/orange.svg` | Add color icon (optional) |
| 2 | `light/theme1/color.js` | Add `orangeColor` definition |
| 3 | `dark/theme1/color.js` | Add `orangeColor` definition |
| 4 | `dark/theme2/color.js` | Add `orangeColor` definition |
| 5 | `dark/theme3/color.js` | Add `orangeColor` definition |
| 6 | `themeConfigNew.js` | Add to `light.theme1.classic.matched` |
| 7 | `themeConfigNew.js` | Add to `light.theme1.white.matched` |
| 8 | `themeConfigNew.js` | Add to `dark.theme1.matched` |
| 9 | `themeConfigNew.js` | Add to `dark.theme2.matched` |
| 10 | `themeConfigNew.js` | Add to `dark.theme3.matched` |
| 11 | `themeConfigNew.js` | Add to `colors.light` |
| 12 | `themeConfigNew.js` | Add to `colors.dark` |
| 13 | `options.js` | Add to `matchedColorOptions` |

---

## Key Files Reference

| File | Purpose |
|------|---------|
| `src/Services/theme/themeConfigNew.js` | Main theme configuration |
| `src/Services/theme/themeSliceNew.js` | Redux slice for theme state |
| `src/Services/theme/options.js` | Selection options for UI |
| `src/Components/settingsbar/Settingsbar.jsx` | Settings panel UI |
| `src/app/rootReducer.js` | Redux root reducer |
| `src/Services/theme/light/theme1/color.js` | Light mode color definitions |
| `src/Services/theme/dark/theme1/color.js` | Dark mode theme1 colors |
| `src/Services/theme/dark/theme2/color.js` | Dark mode theme2 colors |
| `src/Services/theme/dark/theme3/color.js` | Dark mode theme3 colors |

---

# How to Create and Use a Redux Theme Slice

This section explains how to create a Redux slice for theme management from scratch and how to integrate it into your application.

---

## Step 1: Create the Theme Slice File

Create a new file at `src/Services/theme/themeSliceNew.js`:

```javascript
// ============================================================
// THEME SLICE - Complete Implementation
// File: src/Services/theme/themeSliceNew.js
// ============================================================

import { createSlice } from "@reduxjs/toolkit";
import { themeConfigNew } from "../theme/themeConfigNew";
import { darkThemeOptions, lightThemeOptions } from "./options";

// ============================================================
// HELPER FUNCTION: Compute Theme Settings
// This function builds the theme object based on current state
// ============================================================
const computeThemeSettings = ({
  mode,
  selectedTheme,
  layoutColor,
  menuUIColor,
  matchedColor,
}) => {
  // Get base theme from themeConfigNew
  const base = themeConfigNew?.[mode]?.[selectedTheme];
  if (!base) return {};

  // Light mode has additional layoutColor option (classic/white)
  if (mode === "light") {
    if (menuUIColor === "classic") {
      // Path: themeConfigNew.light.theme1.classic.classic
      // or:   themeConfigNew.light.theme1.white.classic
      return base?.[layoutColor]?.classic || {};
    } else {
      // Path: themeConfigNew.light.theme1.classic.matched.purpleColor
      // or:   themeConfigNew.light.theme1.white.matched.greenColor
      return base?.[layoutColor]?.matched?.[matchedColor] || {};
    }
  }

  // Dark mode: directly classic or matched (no layoutColor)
  // Path: themeConfigNew.dark.theme1.classic
  // or:   themeConfigNew.dark.theme2.matched.blueColor
  return menuUIColor === "classic"
    ? base.classic || {}
    : base.matched?.[matchedColor] || {};
};

// ============================================================
// INITIAL STATE
// Define all theme-related state properties
// ============================================================
const initialState = {
  // Mode: "light" or "dark"
  mode: "light",

  // Theme variant: "theme1", "theme2", "theme3"
  // Note: Light mode only has theme1, dark has theme1-3
  selectedTheme: "theme1",

  // Layout color (light mode only): "classic" or "white"
  layoutColor: "classic",

  // Menu UI style: "classic" (gray) or "matched" (colored)
  menuUIColor: "classic",

  // Matched color (when menuUIColor is "matched"):
  // "purpleColor", "greenColor", "blueColor", "darkBlueColor"
  matchedColor: "purpleColor",

  // Typography settings
  font: themeConfigNew.font.inter.value,           // "font-inter"
  textSize: themeConfigNew.textSize.textSmall.value, // "12px"

  // Sidebar orientation: "vertical", "horizontal", "both"
  sidebarOrientation: "vertical",

  // Current color scheme object (for quick access)
  colors: themeConfigNew.colors.purpleColor,
};

// ============================================================
// CREATE SLICE
// ============================================================
const themeSliceNew = createSlice({
  name: "themenew",  // This becomes the key in Redux state: state.themenew

  initialState: {
    ...initialState,
    // Compute initial theme object
    theme: computeThemeSettings(initialState),
    // Set initial colors based on mode
    colors: themeConfigNew?.colors?.light?.purpleColor,
  },

  reducers: {
    // --------------------------------------------------------
    // TOGGLE MODE (Light/Dark)
    // --------------------------------------------------------
    toggleMode(state) {
      // Switch mode
      state.mode = state.mode === "light" ? "dark" : "light";

      // Get available themes for the new mode
      const themeOptions =
        state.mode === "dark" ? darkThemeOptions : lightThemeOptions;

      // Reset to first available theme
      state.selectedTheme = themeOptions[0];

      // Update colors for new mode
      const colorName = Object.keys(themeConfigNew.colors[state.mode])[0];
      state.colors = themeConfigNew.colors[state.mode][colorName];

      // Recompute theme
      state.theme = computeThemeSettings({
        mode: state.mode,
        selectedTheme: state.selectedTheme,
        layoutColor: state.layoutColor,
        menuUIColor: state.menuUIColor,
        matchedColor: state.matchedColor,
      });
    },

    // --------------------------------------------------------
    // SET SELECTED THEME (theme1, theme2, theme3)
    // --------------------------------------------------------
    setSelectedTheme(state, action) {
      state.selectedTheme = action.payload;
      state.theme = computeThemeSettings(state);
    },

    // --------------------------------------------------------
    // SET LAYOUT COLOR (classic/white) - Light mode only
    // --------------------------------------------------------
    setLayoutColor(state, action) {
      state.layoutColor = action.payload;
      state.theme = computeThemeSettings(state);
    },

    // --------------------------------------------------------
    // SET MENU UI COLOR (classic/matched)
    // --------------------------------------------------------
    setMenuUIColor(state, action) {
      state.menuUIColor = action.payload;
      state.theme = computeThemeSettings(state);
    },

    // --------------------------------------------------------
    // SET MATCHED COLOR (purpleColor, greenColor, etc.)
    // --------------------------------------------------------
    setMatchedColor(state, action) {
      state.matchedColor = action.payload;
      state.theme = computeThemeSettings(state);
    },

    // --------------------------------------------------------
    // SET FONT
    // --------------------------------------------------------
    setFont: (state, action) => {
      state.font = action.payload;
    },

    // --------------------------------------------------------
    // SET TEXT SIZE
    // --------------------------------------------------------
    setTextSize: (state, action) => {
      state.textSize = action.payload;
    },

    // --------------------------------------------------------
    // SET SIDEBAR ORIENTATION
    // --------------------------------------------------------
    setSidebarOrientation: (state, action) => {
      state.sidebarOrientation = action.payload;
    },

    // --------------------------------------------------------
    // SET COLORS (updates the colors object directly)
    // --------------------------------------------------------
    setColors: (state, action) => {
      const colorName = action.payload;
      const currentMode = state.mode;
      const colorScheme = themeConfigNew?.colors?.[currentMode]?.[colorName];
      state.colors = colorScheme;
    },
  },
});

// ============================================================
// EXPORT ACTIONS
// These are used with dispatch() in components
// ============================================================
export const {
  toggleMode,
  setSelectedTheme,
  setLayoutColor,
  setMenuUIColor,
  setMatchedColor,
  setFont,
  setTextSize,
  setSidebarOrientation,
  setColors,
} = themeSliceNew.actions;

// ============================================================
// EXPORT REDUCER
// This is used in rootReducer.js
// ============================================================
export default themeSliceNew.reducer;
```

---

## Step 2: Register Slice in rootReducer

Add the slice to your root reducer at `src/app/rootReducer.js`:

```javascript
// src/app/rootReducer.js

import { combineReducers } from "@reduxjs/toolkit";
// ... other imports

// Import the theme slice reducer
import themeSliceNew from "../Services/theme/themeSliceNew";

const rootReducer = combineReducers({
  // ... other reducers

  // Register theme slice with key "themenew"
  // This means state will be accessed as: state.themenew
  themenew: themeSliceNew,

  // ... other reducers and API reducers
});

export default rootReducer;
```

### Key Points:
- The key you use in `combineReducers` (`themenew`) is how you'll access the state
- Access pattern: `useSelector((state) => state.themenew)`

---

## Step 3: Configure Redux Store

Set up the Redux store at `src/app/store.js`:

```javascript
// src/app/store.js

import { configureStore } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import rootReducer from "./rootReducer";

// ============================================================
// PERSIST CONFIGURATION
// Optionally persist theme state to localStorage
// ============================================================
const persistConfig = {
  key: "root",
  storage,
  // Add "themenew" to whitelist if you want theme to persist
  // across page refreshes
  whitelist: ["auth", "themenew"],  // <-- Add "themenew" here
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// ============================================================
// CONFIGURE STORE
// ============================================================
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist actions for serialization check
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export default store;
```

### Persist Theme (Optional):
To persist theme settings across page refreshes, add `"themenew"` to the `whitelist` array in `persistConfig`.

---

## Step 4: Provide Store to Application

Wrap your app with Redux Provider in `src/main.jsx`:

```javascript
// src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./app/store";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
```

---

## Step 5: Use in Components

### 5.1 Access Theme State with useSelector

```javascript
import { useSelector } from 'react-redux';

const MyComponent = () => {
  // Access entire theme state
  const themeState = useSelector((state) => state.themenew);

  // Or destructure specific properties
  const {
    mode,           // "light" or "dark"
    selectedTheme,  // "theme1", "theme2", "theme3"
    layoutColor,    // "classic" or "white"
    menuUIColor,    // "classic" or "matched"
    matchedColor,   // "purpleColor", "greenColor", etc.
    font,           // "font-inter" or "font-public"
    textSize,       // "12px", "13px", "14px"
    theme,          // Computed theme object with all styles
    colors,         // Current color scheme object
  } = useSelector((state) => state.themenew);

  return (
    <div
      style={{
        backgroundColor: theme?.background_color?.page_background,
        color: theme?.text_color?.primary_text_color,
      }}
      className={font}
    >
      Current mode: {mode}
    </div>
  );
};
```

### 5.2 Dispatch Actions with useDispatch

```javascript
import { useDispatch, useSelector } from 'react-redux';
import {
  toggleMode,
  setSelectedTheme,
  setLayoutColor,
  setMenuUIColor,
  setMatchedColor,
  setFont,
  setTextSize,
  setColors,
} from '../Services/theme/themeSliceNew';

const ThemeControls = () => {
  const dispatch = useDispatch();
  const { mode, menuUIColor, matchedColor } = useSelector(
    (state) => state.themenew
  );

  return (
    <div>
      {/* Toggle Light/Dark Mode */}
      <button onClick={() => dispatch(toggleMode())}>
        Switch to {mode === "light" ? "Dark" : "Light"} Mode
      </button>

      {/* Change Menu Style */}
      <button onClick={() => dispatch(setMenuUIColor("matched"))}>
        Use Matched Colors
      </button>

      {/* Change Accent Color */}
      <button
        onClick={() => {
          dispatch(setMatchedColor("greenColor"));
          dispatch(setColors("greenColor"));
        }}
      >
        Use Green Theme
      </button>

      {/* Change Font */}
      <button onClick={() => dispatch(setFont("font-public"))}>
        Use Public Sans Font
      </button>

      {/* Change Text Size */}
      <button onClick={() => dispatch(setTextSize("14px"))}>
        Large Text
      </button>
    </div>
  );
};
```

### 5.3 Complete Themed Component Example

```javascript
import { useSelector } from 'react-redux';

const ThemedCard = ({ title, children }) => {
  const { theme, colors, font, textSize } = useSelector(
    (state) => state.themenew
  );

  return (
    <div
      className={font}
      style={{
        // Background
        backgroundColor: theme?.background_color?.content_area_background,

        // Border
        border: theme?.border_color?.stroke,
        borderRadius: "8px",

        // Shadow
        boxShadow: theme?.boxShadow?.dropDown_shadow,

        // Spacing
        padding: "16px",
        margin: "8px",

        // Typography
        fontSize: textSize,
      }}
    >
      {/* Title with accent color */}
      <h3
        style={{
          color: theme?.text_color?.primary_text_color,
          borderBottom: `2px solid ${colors?.main_color}`,
          paddingBottom: "8px",
          marginBottom: "12px",
        }}
      >
        {title}
      </h3>

      {/* Content */}
      <div
        style={{
          color: theme?.text_color?.secondary_text_color,
        }}
      >
        {children}
      </div>

      {/* Accent button */}
      <button
        style={{
          backgroundColor: colors?.main_color,
          color: "#FFFFFF",
          border: "none",
          padding: "8px 16px",
          borderRadius: "4px",
          marginTop: "12px",
          cursor: "pointer",
        }}
      >
        Action
      </button>
    </div>
  );
};

export default ThemedCard;
```

---

## Slice Creation Summary

| Step | File | Action |
|------|------|--------|
| 1 | `src/Services/theme/themeSliceNew.js` | Create slice with createSlice() |
| 2 | `src/app/rootReducer.js` | Import and add to combineReducers() |
| 3 | `src/app/store.js` | Configure store (optional: add to persist whitelist) |
| 4 | `src/main.jsx` | Wrap app with Provider and PersistGate |
| 5 | Components | Use useSelector() and useDispatch() |

---

## Slice Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         REDUX SLICE ARCHITECTURE                            │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│  themeSliceNew.js                                                           │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │  createSlice({                                                         │ │
│  │    name: "themenew",                                                   │ │
│  │    initialState: { mode, selectedTheme, theme, colors, ... },          │ │
│  │    reducers: {                                                         │ │
│  │      toggleMode,                                                       │ │
│  │      setSelectedTheme,                                                 │ │
│  │      setLayoutColor,                                                   │ │
│  │      setMenuUIColor,                                                   │ │
│  │      setMatchedColor,                                                  │ │
│  │      setFont,                                                          │ │
│  │      setTextSize,                                                      │ │
│  │      setSidebarOrientation,                                            │ │
│  │      setColors,                                                        │ │
│  │    }                                                                   │ │
│  │  })                                                                    │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                    │                                        │
│                    ┌───────────────┴───────────────┐                        │
│                    ▼                               ▼                        │
│           Export Actions                   Export Reducer                   │
│           (for dispatch)                  (for rootReducer)                 │
└─────────────────────────────────────────────────────────────────────────────┘
                    │                               │
                    │                               ▼
                    │         ┌─────────────────────────────────────────────┐
                    │         │  rootReducer.js                             │
                    │         │  combineReducers({                          │
                    │         │    themenew: themeSliceNew,  ◄──────────────┤
                    │         │    ...otherReducers                         │
                    │         │  })                                         │
                    │         └─────────────────────────────────────────────┘
                    │                               │
                    │                               ▼
                    │         ┌─────────────────────────────────────────────┐
                    │         │  store.js                                   │
                    │         │  configureStore({                           │
                    │         │    reducer: persistedReducer                │
                    │         │  })                                         │
                    │         └─────────────────────────────────────────────┘
                    │                               │
                    │                               ▼
                    │         ┌─────────────────────────────────────────────┐
                    │         │  main.jsx                                   │
                    │         │  <Provider store={store}>                   │
                    │         │    <App />                                  │
                    │         │  </Provider>                                │
                    │         └─────────────────────────────────────────────┘
                    │                               │
                    ▼                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│  Components                                                                 │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │  const dispatch = useDispatch();                                       │ │
│  │  const { theme, colors } = useSelector((state) => state.themenew);     │ │
│  │                                                                        │ │
│  │  dispatch(toggleMode());           // Use exported actions             │ │
│  │  dispatch(setMatchedColor("greenColor"));                              │ │
│  │                                                                        │ │
│  │  <div style={{ color: theme.text_color.primary_text_color }}>         │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Creating a Custom Theme Slice (From Scratch)

If you want to create your own theme slice with different properties:

### Minimal Theme Slice Template

```javascript
// src/Services/theme/myThemeSlice.js

import { createSlice } from "@reduxjs/toolkit";

// Your theme configuration
const myThemeConfig = {
  light: {
    background: "#FFFFFF",
    text: "#000000",
    primary: "#007BFF",
  },
  dark: {
    background: "#1A1A1A",
    text: "#FFFFFF",
    primary: "#0D6EFD",
  },
};

const initialState = {
  mode: "light",
  theme: myThemeConfig.light,
};

const myThemeSlice = createSlice({
  name: "mytheme",
  initialState,
  reducers: {
    toggleMode(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
      state.theme = myThemeConfig[state.mode];
    },
    setMode(state, action) {
      state.mode = action.payload;
      state.theme = myThemeConfig[action.payload];
    },
  },
});

export const { toggleMode, setMode } = myThemeSlice.actions;
export default myThemeSlice.reducer;
```

### Register and Use:

```javascript
// rootReducer.js
import myThemeSlice from "../Services/theme/myThemeSlice";

const rootReducer = combineReducers({
  mytheme: myThemeSlice,
});

// Component
const { theme, mode } = useSelector((state) => state.mytheme);
dispatch(toggleMode());
