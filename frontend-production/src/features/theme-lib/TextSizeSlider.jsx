import { useState, useEffect, useMemo, forwardRef, memo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RotateCcw } from "lucide-react";
import { setTextSize } from "./themeSlice";
import { TEXT_SIZE_MIN, TEXT_SIZE_MAX, TEXT_SIZE_DEFAULT } from "./fonts";

const TextSizeSlider = forwardRef(
  (
    {
      min = TEXT_SIZE_MIN,
      max = TEXT_SIZE_MAX,
      step = 1,
      defaultValue = TEXT_SIZE_DEFAULT,
      showReset = true,
      showLabel = true,
      className = "",
    },
    ref
  ) => {
    const dispatch = useDispatch();
    const textSize = useSelector((state) => state.theme.textSize);

    // Parse textSize to number
    const currentValue = useMemo(() => {
      if (typeof textSize === "number") return textSize;
      return parseInt(textSize, 10) || defaultValue;
    }, [textSize, defaultValue]);

    const [isDragging, setIsDragging] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [localValue, setLocalValue] = useState(currentValue);

    // Sync local value with Redux state
    useEffect(() => {
      if (!isDragging) {
        setLocalValue(currentValue);
      }
    }, [currentValue, isDragging]);

    // Calculate fill percentage
    const percentage = useMemo(() => {
      return ((localValue - min) / (max - min)) * 100;
    }, [localValue, min, max]);

    // Calculate tick count
    const totalSteps = max - min;
    const tickCount = totalSteps + 1;

    const handleChange = (e) => {
      const newValue = parseInt(e.target.value, 10);
      setLocalValue(newValue);
      dispatch(setTextSize(newValue));
    };

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = () => setIsDragging(false);

    const handleReset = () => {
      setLocalValue(defaultValue);
      dispatch(setTextSize(defaultValue));
    };

    const isDefault = localValue === defaultValue;

    return (
      <div ref={ref} className={`w-full ${className}`} style={{ fontSize: "14px" }}>
        {/* Header */}
        {(showLabel || showReset) && (
          <div className="flex items-center mb-2">
            <div className="flex items-center gap-1">
              {showReset && !isDefault && (
                <button
                  onClick={handleReset}
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                  title="Reset to default"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              {showLabel && (
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Size
                </span>
              )}
            </div>
          </div>
        )}

        {/* Slider Container */}
        <div className="relative pt-2 pb-2">
          {/* Tooltip */}
          {(isDragging || isHovering) && (
            <div
              className="absolute -top-full transform -translate-x-1/2 px-2.5 py-1
                       bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900
                       text-xs font-medium rounded-md shadow-lg whitespace-nowrap z-20
                       transition-opacity duration-150"
              style={{ left: `${percentage}%` }}
            >
              {localValue}px
              <div
                className="absolute top-full left-1/2 -translate-x-1/2
                            border-4 border-transparent border-t-gray-800 dark:border-t-gray-200"
              />
            </div>
          )}

          {/* Track Container */}
          <div className="relative h-2.5">
            {/* Track Background */}
            <div className="absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600 overflow-hidden">
              {/* Gradient Fill */}
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width: `${percentage}%`,
                  background: `linear-gradient(to right, color-mix(in srgb, var(--color-accent) 70%, white), var(--color-accent))`,
                }}
              />

              {/* Tick Marks inside track */}
              <div className="absolute inset-0 flex items-center justify-evenly px-1">
                {Array.from({ length: tickCount }).map((_, index) => (
                  <div
                    key={index}
                    className="w-px h-1.5 bg-white/40 dark:bg-white/30"
                  />
                ))}
              </div>
            </div>

            {/* Custom Thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none z-10"
              style={{ left: `calc(${percentage}% - 10px)` }}
            >
              {/* Outer ring with shadow */}
              <div
                className="w-full h-full rounded-full p-1 transition-shadow duration-150"
                style={{
                  background: "linear-gradient(to bottom, #ffffff 0%, #e0e0e0 100%)",
                  boxShadow: isDragging
                    ? `0 2px 8px rgba(0, 0, 0, 0.25), 0 0 0 8px color-mix(in srgb, var(--medium-color) 60%, transparent)`
                    : isHovering
                      ? `0 2px 8px rgba(0, 0, 0, 0.25), 0 0 0 6px color-mix(in srgb, var(--medium-color) 50%, transparent)`
                      : "0 2px 8px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0, 0, 0, 0.15)",
                }}
              >
                {/* Inner circle */}
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    background: "linear-gradient(to bottom, #ffffff 0%, #d0d0d0 100%)",
                  }}
                />
              </div>
            </div>

            {/* Hidden Range Input */}
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={localValue}
              onChange={handleChange}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onTouchStart={handleMouseDown}
              onTouchEnd={handleMouseUp}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
          </div>
        </div>
      </div>
    );
  }
);

TextSizeSlider.displayName = "TextSizeSlider";
export default memo(TextSizeSlider);
