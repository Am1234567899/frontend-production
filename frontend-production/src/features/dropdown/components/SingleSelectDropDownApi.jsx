import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Search, X, Loader2 } from 'lucide-react';
import { useLazyFetchrelatedFieldInfiniteDataQuery } from '../api/dropdownApi';
import { SEARCH_DEBOUNCE_DELAY, DEFAULT_PAGE_SIZE } from '../../dynamic-form/utils/constants';

/**
 * SingleSelectDropDownApi - Single select dropdown that fetches options from API
 *
 * @param {string|number} value - Selected value (ID)
 * @param {function} onChange - Callback when value changes: (value, displayName, fullData) => void
 * @param {string} name - Field name
 * @param {string} url - API endpoint URL for fetching options
 * @param {string} relatedFieldName - Field name to display (e.g., 'customer_name')
 * @param {string} placeholder - Placeholder text
 * @param {boolean} isError - Whether field has error
 * @param {boolean} readOnly - Whether field is read-only
 * @param {boolean} isMandatoryField - Whether field is mandatory
 * @param {string} displayValue - Current display value (for edit mode)
 * @param {string} className - Additional CSS classes
 */
const SingleSelectDropDownApi = ({
  value,
  onChange,
  name,
  url,
  relatedFieldName = 'name',
  placeholder = 'Select...',
  isError = false,
  readOnly = false,
  isMandatoryField = false,
  displayValue = '',
  className = '',
}) => {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [dropdownData, setDropdownData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedDisplay, setSelectedDisplay] = useState(displayValue);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

  // Refs
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const searchInputRef = useRef(null);
  const listRef = useRef(null);
  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);

  // RTK Query hook
  const [triggerFetch, { isFetching, isLoading }] = useLazyFetchrelatedFieldInfiniteDataQuery();
  console.log("it called", url)
  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, SEARCH_DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Reset pagination when search changes
  useEffect(() => {
    setPage(1);
    setDropdownData([]);
    setHasMore(true);
  }, [debouncedSearch]);

  // Fetch data when dropdown opens or search/page changes
  useEffect(() => {
    if (isOpen && url) {
      fetchData();
    }
  }, [isOpen, debouncedSearch, page]);

  // Update display value when prop changes
  useEffect(() => {
    if (displayValue) {
      setSelectedDisplay(displayValue);
    }
  }, [displayValue]);

  const fetchData = async () => {
    if (!url) return;

    try {
      const result = await triggerFetch({
        url,
        page,
        page_size: DEFAULT_PAGE_SIZE,
        search: debouncedSearch,
      }).unwrap();

      const newData = result?.results || result || [];

      if (page === 1) {
        setDropdownData(newData);
      } else {
        setDropdownData((prev) => [...prev, ...newData]);
      }

      // Check if there's more data
      const totalCount = result?.count || 0;
      const loadedCount = page === 1 ? newData.length : dropdownData.length + newData.length;
      setHasMore(loadedCount < totalCount);
    } catch (error) {
      console.error('Error fetching dropdown data:', error);
    }
  };

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!isOpen || !loadMoreRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isFetching) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.1 }
    );

    observerRef.current.observe(loadMoreRef.current);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [isOpen, hasMore, isFetching]);

  // Update dropdown position
  useEffect(() => {
    const updatePosition = () => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setDropdownPosition({
          top: rect.bottom + 4,
          left: rect.left,
          width: Math.max(rect.width, 250),
        });
      }
    };

    if (isOpen) {
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);

      // Focus search input
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 0);

      return () => {
        window.removeEventListener('scroll', updatePosition, true);
        window.removeEventListener('resize', updatePosition);
      };
    }
  }, [isOpen]);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target) &&
        panelRef.current &&
        !panelRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Handle selection
  const handleSelect = (item) => {
    const itemValue = item.id || item.value;
    const itemDisplay = item[relatedFieldName] || item.name || item.label || '';

    setSelectedDisplay(itemDisplay);
    onChange(itemValue, itemDisplay, item);
    setIsOpen(false);
    setSearchTerm('');
  };

  // Handle clear
  const handleClear = (e) => {
    e.stopPropagation();
    setSelectedDisplay('');
    onChange(null, '', null);
  };

  // Toggle dropdown
  const handleToggle = () => {
    if (!readOnly) {
      setIsOpen(!isOpen);
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (readOnly) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(!isOpen);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  // Get display text
  const displayText = selectedDisplay || placeholder;
  const hasValue = value !== null && value !== undefined && value !== '';

  return (
    <div className={`relative ${className}`}>
      {/* Trigger */}
      <div
        ref={triggerRef}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        tabIndex={readOnly ? -1 : 0}
        className={`
          flex items-center justify-between gap-2 px-3 py-2
          border rounded-lg cursor-pointer transition-colors
          ${readOnly ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed' : 'bg-white dark:bg-dark-100'}
          ${isError ? 'border-red-500' : 'border-gray-300 dark:border-dark-200'}
          ${isOpen ? 'ring-2 ring-primary-500 border-primary-500' : ''}
          hover:border-gray-400 dark:hover:border-gray-500
        `}
      >
        <span className={`truncate ${hasValue ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
          {displayText}
        </span>

        <div className="flex items-center gap-1">
          {/* Clear button */}
          {hasValue && !readOnly && (
            <button
              type="button"
              onClick={handleClear}
              className="p-0.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}

          {/* Chevron */}
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          />
        </div>
      </div>

      {/* Dropdown Panel */}
      {isOpen && createPortal(
        <div
          ref={panelRef}
          data-dropdown-portal="true"
          className="fixed z-[9999] bg-white dark:bg-dark-100 border border-gray-200 dark:border-dark-200 rounded-lg shadow-xl overflow-hidden"
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
            width: dropdownPosition.width,
          }}
        >
          {/* Search Input */}
          <div className="p-2 border-b border-gray-200 dark:border-dark-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 dark:border-dark-200 rounded-md bg-transparent text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Options List */}
          <div
            ref={listRef}
            className="overflow-y-auto max-h-60"
          >
            {/* Loading state for initial load */}
            {isLoading && page === 1 && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 text-primary-500 animate-spin" />
              </div>
            )}

            {/* Options */}
            {dropdownData.length > 0 ? (
              <>
                {dropdownData.map((item, index) => {
                  const itemValue = item.id || item.value;
                  const itemDisplay = item[relatedFieldName] || item.name || item.label || '';
                  const isSelected = value === itemValue;

                  return (
                    <div
                      key={itemValue || index}
                      onClick={() => handleSelect(item)}
                      className={`
                        flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors
                        ${isSelected ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-gray-50 dark:hover:bg-dark-200'}
                      `}
                    >
                      {/* Radio indicator */}
                      <div
                        className={`
                          w-4 h-4 rounded-full border-2 flex items-center justify-center
                          ${isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300 dark:border-gray-600'}
                        `}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>

                      <span className={`text-sm ${isSelected ? 'text-primary-600 dark:text-primary-400 font-medium' : 'text-gray-700 dark:text-gray-200'}`}>
                        {itemDisplay}
                      </span>
                    </div>
                  );
                })}

                {/* Load more trigger */}
                <div ref={loadMoreRef} className="h-1" />

                {/* Loading more indicator */}
                {isFetching && page > 1 && (
                  <div className="flex items-center justify-center py-2">
                    <Loader2 className="w-4 h-4 text-primary-500 animate-spin" />
                  </div>
                )}
              </>
            ) : (
              !isLoading && (
                <div className="px-3 py-8 text-center text-sm text-gray-500">
                  No results found
                </div>
              )
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default SingleSelectDropDownApi;
