import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Palette, Check, Maximize2, RotateCcw, X } from "lucide-react";
import {
  setColorScheme,
  setFontFamily,
  resetTheme,
} from "./themeSlice";
import ModeCard from "../../components/common/Card/ModeCard";
import { colorSchemes } from "./colors";
import { fontFamilies } from "./fonts";
import TextSizeSlider from "./TextSizeSlider";

const PreferencesDropdown = () => {
  const dispatch = useDispatch();
  const { mode, colorScheme, fontFamily, textSize } = useSelector(
    (state) => state.theme
  );

  // Check if any setting differs from defaults
  const hasChanges = mode !== "light" || colorScheme !== "orange" || fontFamily !== "inter" || textSize !== 14;
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Palette Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors cursor-pointer"
        aria-label="Preferences"
      >
        <Palette className="w-5 h-5" />
      </button>

      {/* Dropdown Card */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-dark-100 rounded-lg shadow-lg border border-gray-200 dark:border-dark-200 py-3 z-50">
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200 dark:border-dark-200 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Preferences
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleFullscreen}
                className="p-1.5 rounded-full bg-gray-100 dark:bg-dark-200 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
                title="Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => dispatch(resetTheme())}
                className="relative p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
                title="Reset all"
              >
                <RotateCcw className="w-4 h-4" />
                {hasChanges && (
                  <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-(--main-color) rounded-full" />
                )}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Theme Mode Card */}
          <div className="px-4 py-3 border-b border-gray-100 dark:border-dark-200">
            <ModeCard />
          </div>

          {/* Color Scheme Row */}
          <div className="px-4 py-3 border-b border-gray-100 dark:border-dark-200">
            <div className="flex items-center gap-1 mb-2">
              {colorScheme !== "orange" && (
                <button
                  onClick={() => dispatch(setColorScheme("orange"))}
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-pointer"
                  title="Reset to default"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Color</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {Object.entries(colorSchemes).map(([key, scheme]) => {
                const isSelected = colorScheme === key;
                const previewColor = scheme.light.main_color;
                return (
                  <button
                    key={key}
                    onClick={() => dispatch(setColorScheme(key))}
                    className={`relative w-8 h-8 rounded-lg transition-all mx-auto cursor-pointer ${isSelected
                      ? "ring-2 ring-offset-2 ring-offset-white dark:ring-offset-dark-100"
                      : "hover:scale-110"
                      }`}
                    style={{
                      backgroundColor: previewColor,
                      ...(isSelected && { '--tw-ring-color': 'var(--medium-color)' })
                    }}
                    title={scheme.name}
                  >
                    {isSelected && (
                      <Check className="w-4 h-4 text-white absolute inset-0 m-auto" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Family Row */}
          <div className="px-4 py-3 border-b border-gray-100 dark:border-dark-200">
            <div className="flex items-center gap-1 mb-2">
              {fontFamily !== "inter" && (
                <button
                  onClick={() => dispatch(setFontFamily("inter"))}
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors cursor-pointer"
                  title="Reset to default"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Font</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(fontFamilies).map(([key, font]) => {
                const isSelected = fontFamily === key;
                return (
                  <button
                    key={key}
                    onClick={() => dispatch(setFontFamily(key))}
                    className={`px-3 py-2 rounded-lg text-sm transition-all cursor-pointer ${isSelected
                      ? "bg-accent-light text-accent border border-accent"
                      : "bg-gray-100 dark:bg-dark-200 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-300"
                      }`}
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Text Size Row */}
          <div className="px-4 py-3">
            <TextSizeSlider showLabel={true} showReset={true} />
            {/* <GradientSlider/> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default PreferencesDropdown;
