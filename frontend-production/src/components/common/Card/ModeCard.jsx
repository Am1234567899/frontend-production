import { forwardRef, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Cloud, Moon } from 'lucide-react';
import { toggleMode } from '../../../features/theme-lib/themeSlice';

const ModeCard = forwardRef(({ className = '' }, ref) => {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);
  const isDark = mode === 'dark';

  const handleToggle = () => {
    dispatch(toggleMode());
  };

  return (
    <div
      ref={ref}
      onClick={handleToggle}
      className={`
        relative p-4 rounded-xl cursor-pointer
        transition-colors duration-200 border-[0.5px] border-(--stroke-without-width-value)
        ${isDark ? 'bg-[#23262e]' : 'bg-[#F0F0F0]'}
        ${className}
      `}
    >
      {/* Header with icon and toggle */}
      <div className="flex items-center justify-between mb-6">
        {/* Cloud Moon Icon */}
        <div className="relative">
          <Cloud
            size={28}
            className={`text-gray-500 relative z-10 ${isDark ? 'fill-[#23262e]' : 'text-gray-500'}`} />
          <Moon
            size={14}
            className={`absolute top-0 left-3.5 ${isDark ? 'fill-white' : 'text-gray-500'}`}
          />
        </div>

        {/* Toggle Switch */}
        <div
          className={`
            relative w-12 h-6 rounded-full
            transition-colors duration-200
            ${isDark ? 'bg-gray-600' : 'bg-gray-300'}
          `}
        >
          {/* Custom Thumb */}
          <div
            className={`absolute top-0.5 w-5 h-5 transition-transform duration-200
              ${isDark ? 'translate-x-6' : 'translate-x-0.5'}`}
          >
            <div
              className="w-full h-full rounded-full p-0.5"
              style={{
                background: "linear-gradient(to bottom, #ffffff 0%, #e0e0e0 100%)",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0, 0, 0, 0.15)",
              }}
            >
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: "linear-gradient(to bottom, #ffffff 0%, #d0d0d0 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mode Label */}
      <p className={`
        text-base font-medium
        ${isDark ? 'text-gray-300' : 'text-gray-700'}
      `}>
        Mode
      </p>
    </div>
  );
});

ModeCard.displayName = 'ModeCard';
export default memo(ModeCard);
