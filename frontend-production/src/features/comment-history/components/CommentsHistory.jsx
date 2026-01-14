import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, History, GitBranch, MessageSquare } from 'lucide-react';
import classNames from 'classnames';
import HistoryTab from './HistoryTab';
import VersionTab from './VersionTab';
import CommentSection from './CommentSection';
import PrimaryButton from '../../../components/common/Button/PrimaryButton';
import DynamicTabs from '../../../components/common/DynamicTabs';
import styles from '../styles.module.css';

const TAB_KEYS = ['History', 'Version', 'Comments'];
const TAB_ICONS = {
  History: <History className="w-3.5 h-3.5" />,
  Version: <GitBranch className="w-3.5 h-3.5" />,
  Comments: <MessageSquare className="w-3.5 h-3.5" />,
};

const CommentsHistory = ({
  id,
  created_by_detail,
  buttonRef,
  isHovered = false,
  isActive = false,
  onOpenChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeTab, setActiveTab] = useState('History');
  const panelRef = useRef(null);

  // Handle close with animation
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      onOpenChange?.(false);
    }, 250);
  };

  // Handle open
  const handleOpen = () => {
    setIsOpen(true);
    onOpenChange?.(true);
  };

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        handleClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Trigger button when closed
  if (!isOpen) {
    return (
      <PrimaryButton
        ref={buttonRef}
        type="button"
        variant="outline_2"
        size="sm"
        onClick={handleOpen}
      >
        <span className="flex items-center gap-2">
          <History className="w-4 h-4" />
          History
        </span>
      </PrimaryButton>
    );
  }

  // Render panel in portal
  return createPortal(
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[9998]"
        onClick={handleClose}
      />

      {/* Sliding Panel */}
      <div
        ref={panelRef}
        className={classNames(
          'fixed bottom-2 right-2 w-[420px] h-[85vh] z-[9999]',
          'bg-white dark:bg-dark-100 rounded-lg',
          'border border-border_color dark:border-border_color_dark',
          'shadow-xl flex flex-col overflow-hidden',
          isClosing ? styles.panelExit : styles.panel
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border_color dark:border-border_color_dark">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Record Details
          </h2>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-border_color dark:border-border_color_dark px-4 pt-2">
          <DynamicTabs
            tabKeys={TAB_KEYS}
            activeTab={activeTab}
            onSelect={setActiveTab}
            tabIcons={TAB_ICONS}
          />
        </div>

        {/* Tab Content */}
        <div className={classNames('flex-1 overflow-hidden', styles.historyScroll)}>
          {activeTab === 'History' && (
            <HistoryTab id={id} created_by_detail={created_by_detail} />
          )}
          {activeTab === 'Version' && (
            <VersionTab id={id} />
          )}
          {activeTab === 'Comments' && (
            <CommentSection id={id} />
          )}
        </div>
      </div>
    </>,
    document.body
  );
};

export default CommentsHistory;
