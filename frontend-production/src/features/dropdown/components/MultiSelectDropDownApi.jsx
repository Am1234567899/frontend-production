import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Search, X, Loader2, Check } from 'lucide-react';
import { useLazyFetchrelatedFieldInfiniteDataQuery } from '../api/dropdownApi';
import { SEARCH_DEBOUNCE_DELAY, DEFAULT_PAGE_SIZE } from '../../dynamic-form/utils/constants';

/**
 * MultiSelectDropDownApi - Multi-select dropdown that fetches options from API
 *
 * @param {Array} value - Array of selected values (IDs)
 * @param {function} onChange - Callback when values change: (values, displayDetails) => void
 * @param {string} name - Field name
 * @param {string} url - API endpoint URL for fetching options
 * @param {string} relatedFieldName - Field name to display (e.g., 'customer_name')
 * @param {string} placeholder - Placeholder text
 * @param {boolean} isError - Whether field has error
 * @param {boolean} readOnly - Whether field is read-only
 * @param {boolean} isMandatoryField - Whether field is mandatory
 * @param {Array} displayDetails - Array of objects with display info for edit mode
 * @param {string} className - Additional CSS classes
 */
const MultiSelectDropDownApi = ({
  value = [],
  onChange,
  name,
  url,
  relatedFieldName = 'name',
  placeholder = 'Select...',
  isError = false,
  readOnly = false,
  isMandatoryField = false,
  displayDetails = [],
  className = '',
}) => {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [dropdownData, setDropdownData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedItems, setSelectedItems] = useState(displayDetails);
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

  // Update selected items when displayDetails prop changes
  useEffect(() => {
    if (displayDetails && displayDetails.length > 0) {
      setSelectedItems(displayDetails);
    }
  }, [displayDetails]);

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
          width: Math.max(rect.width, 300),
        });
      }
    };

    if (isOpen) {
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);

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

  // Handle item toggle
  const handleToggleItem = (item) => {
    const itemValue = item.id || item.value;
    const itemDisplay = item[relatedFieldName] || item.name || item.label || '';
    const isSelected = value.includes(itemValue);

    let newValues;
    let newSelectedItems;

    if (isSelected) {
      // Remove item
      newValues = value.filter((v) => v !== itemValue);
      newSelectedItems = selectedItems.filter((si) => (si.id || si.value) !== itemValue);
    } else {
      // Add item
      newValues = [...value, itemValue];
      newSelectedItems = [...selectedItems, { id: itemValue, [relatedFieldName]: itemDisplay, name: itemDisplay }];
    }

    setSelectedItems(newSelectedItems);
    onChange(newValues, newSelectedItems);
  };

  // Handle remove chip
  const handleRemoveChip = (e, itemValue) => {
    e.stopPropagation();
    if (readOnly) return;

    const newValues = value.filter((v) => v !== itemValue);
    const newSelectedItems = selectedItems.filter((si) => (si.id || si.value) !== itemValue);

    setSelectedItems(newSelectedItems);
    onChange(newValues, newSelectedItems);
  };

  // Handle clear all
  const handleClearAll = (e) => {
    e.stopPropagation();
    setSelectedItems([]);
    onChange([], []);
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

  const hasValue = value.length > 0;

  return (
    <div className={`relative ${className}`}>
      {/* Trigger */}
      <div
        ref={triggerRef}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        tabIndex={readOnly ? -1 : 0}
        className={`
          flex items-center justify-between gap-2 px-3 py-2 min-h-[42px]
          border rounded-lg cursor-pointer transition-colors
          ${readOnly ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed' : 'bg-white dark:bg-dark-100'}
          ${isError ? 'border-red-500' : 'border-gray-300 dark:border-dark-200'}
          ${isOpen ? 'ring-2 ring-primary-500 border-primary-500' : ''}
          hover:border-gray-400 dark:hover:border-gray-500
        `}
      >
        {/* Selected chips or placeholder */}
        <div className="flex-1 flex flex-wrap gap-1">
          {hasValue ? (
            selectedItems.map((item) => {
              const itemValue = item.id || item.value;
              const itemDisplay = item[relatedFieldName] || item.name || item.label || '';

              return (
                <span
                  key={itemValue}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full"
                >
                  {itemDisplay}
                  {!readOnly && (
                    <button
                      type="button"
                      onClick={(e) => handleRemoveChip(e, itemValue)}
                      className="hover:bg-primary-200 dark:hover:bg-primary-800 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              );
            })
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {/* Clear all button */}
          {hasValue && !readOnly && (
            <button
              type="button"
              onClick={handleClearAll}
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

          {/* Selected count */}
          {hasValue && (
            <div className="px-3 py-2 text-xs text-gray-500 border-b border-gray-200 dark:border-dark-200">
              {value.length} selected
            </div>
          )}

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
                  const isSelected = value.includes(itemValue);

                  return (
                    <div
                      key={itemValue || index}
                      onClick={() => handleToggleItem(item)}
                      className={`
                        flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors
                        ${isSelected ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-gray-50 dark:hover:bg-dark-200'}
                      `}
                    >
                      {/* Checkbox indicator */}
                      <div
                        className={`
                          w-4 h-4 rounded border flex items-center justify-center
                          ${isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300 dark:border-gray-600'}
                        `}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white" />}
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

export default MultiSelectDropDownApi;
