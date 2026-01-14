import { useState } from 'react';
import { Tabs, Tab } from '@mui/material';
import classNames from 'classnames';

const DynamicTabs = ({ tabKeys = [], activeTab = '', onSelect = () => { }, tabIcons = {} }) => {
  const [hoveredTab, setHoveredTab] = useState(null);

  const handleTabChange = (_event, newValue) => {
    onSelect(newValue);
  };

  return (
    <div>
      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        aria-label="dynamic tabs"
        sx={{
          minHeight: 'unset',
          '& .MuiTabs-indicator': {
            borderRadius: '5px',
            backgroundColor: 'var(--color-primary-500)',
            height: '2px',
          },
        }}
      >
        {tabKeys
          .filter((tab) => tab?.toLowerCase() !== 'other')
          .map((tab, index) => {
            const isActive = activeTab === tab;
            const isHovered = hoveredTab === tab;

            return (
              <Tab
                key={tab}
                disableRipple
                disableTouchRipple
                value={tab}
                label={
                  <div
                    onMouseEnter={() => setHoveredTab(tab)}
                    onMouseLeave={() => setHoveredTab(null)}
                    className={classNames(
                      "flex items-center gap-[5px] rounded-[5px] h-6 py-1 px-2",
                      "font-normal not-italic tracking-[0.034px] leading-4 text-[12px] capitalize",
                      "transition-colors duration-200 border-[0.5px]",
                      {
                        // Border colors
                        "border-primary-500 dark:border-primary-400": isActive || isHovered,
                        "border-border_color dark:border-border_color_dark": !isActive && !isHovered,

                        // Background colors - soft primary for active/hovered
                        "bg-primary-50 dark:bg-primary-900/30": isActive || isHovered,
                        "bg-transparent": !isActive && !isHovered,

                        // Text colors
                        "text-primary-600 dark:text-primary-400": isActive || isHovered,
                        "text-gray-600 dark:text-gray-400": !isActive && !isHovered,
                      }
                    )}
                  >
                    <span className="flex items-center gap-[3px] bg-transparent">
                      {tabIcons[tab] && <span className="flex items-center">{tabIcons[tab]}</span>}
                      {tab}
                    </span>
                  </div>
                }
                onClick={() => {
                  onSelect(tab);
                }}
                sx={{
                  p: 0,
                  minWidth: 'unset',
                  pt: 0,
                  pb: '8px',
                  minHeight: 'unset',
                  mb: '-1px',
                  ml: index === 0 ? 0 : '8px',
                  borderTopRightRadius: '5px',
                  borderTopLeftRadius: '5px',
                }}
              />
            );
          })}
      </Tabs>
    </div>
  );
};

export default DynamicTabs;
