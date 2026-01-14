import { useMemo, useCallback, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import DataTable from '../DataTable';
import { FilterData } from '../../../filter';
import { generateColumnsFromMetadata } from '../../utils/dynamicColumnMapper';
import { useModuleAPI } from '../../../../hooks/useModuleAPI';
import { useListViewQueryMutation } from '../../../../hooks/useListViewQueryMutation';
import { setActiveFilters, selectActiveFilters, clearFilterState } from '../../../../store/slices/filterSlice';

const DynamicListPage = ({
  moduleSlug: moduleSlugOverride,
  fieldIdentifier = 'onetoone',
  onRowClick,
  additionalColumns = [],
  showAddButton = true,
  addButtonLabel,
  onAddClick,
  showFilterButton = true,
  filterButtonLabel = 'Filter',
  onFilterClick,
  tableProps = {},
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [clearSelectionFn, setClearSelectionFn] = useState(() => null);
  const activeFilters = useSelector(selectActiveFilters);

  // Get module slug from URL or use override
  const moduleSlug = useMemo(() => {
    if (moduleSlugOverride) return moduleSlugOverride;
    const pathSegments = location.pathname.split('/').filter(Boolean);
    return pathSegments[0];
  }, [moduleSlugOverride, location.pathname]);

  // Get module metadata
  const { currentModule, currentModuleDataForForm, isLoading: isModuleLoading } = useModuleAPI();

  // Get API functions for this module
  const {
    fetchList,
    listResult,
    deleteRecord: _deleteRecord,
    bulkDelete,
    bulkActivate,
    bulkApprove,
    bulkUnapprove,
    bulkDeactivate,
    bulkLock,
    bulkUnlock,
  } = useListViewQueryMutation(moduleSlug);
  void _deleteRecord; // Will be used for single record delete

  // Fetch data when module is ready or filters change
  useEffect(() => {
    if (fetchList && currentModuleDataForForm) {
      // Call the fetch function with filter params
      fetchList(activeFilters || {});
    }
  }, [fetchList, currentModuleDataForForm, activeFilters]);

  // Extract data from result
  const { data: apiData, isLoading: isDataLoading, isFetching, error } = listResult || {};

  // Get the actual data array (handle different API response formats)
  const tableData = useMemo(() => {
    if (!apiData) return [];
    // Handle paginated response: { results: [...], count: N }
    if (apiData.results && Array.isArray(apiData.results)) {
      return apiData.results;
    }
    // Handle direct array response
    if (Array.isArray(apiData)) {
      return apiData;
    }
    return [];
  }, [apiData]);

  // Generate columns from metadata
  const columns = useMemo(() => {
    if (!currentModuleDataForForm) return [];

    const dynamicColumns = generateColumnsFromMetadata(currentModuleDataForForm, {
      identifier: fieldIdentifier,
    });

    // Append additional columns if provided
    return [...dynamicColumns, ...additionalColumns];
  }, [currentModuleDataForForm, fieldIdentifier, additionalColumns]);

  // Extract initial column pinning from column definitions
  const initialColumnPinning = useMemo(() => {
    const left = [];
    const right = [];
    columns.forEach(col => {
      if (col.pinned === 'left') left.push(col.id);
      else if (col.pinned === 'right') right.push(col.id);
    });
    return { left, right };
  }, [columns]);

  // Create a stable key that changes when pinning config changes
  // This forces DataTable to remount with correct initial pinning state
  const tableKey = useMemo(() => {
    const pinningKey = [...initialColumnPinning.left, ...initialColumnPinning.right].join('-');
    return `table-${moduleSlug}-${pinningKey}`;
  }, [moduleSlug, initialColumnPinning]);

  // Handle row click - navigate to detail page by default
  const handleRowClick = useCallback(
    (row) => {
      if (onRowClick) {
        onRowClick(row);
      } else {
        // Default navigation to detail page
        navigate(`/${moduleSlug}/${row.id}`);
      }
    },
    [onRowClick, navigate, moduleSlug]
  );

  // Handle add button click
  const handleAddClick = useCallback(() => {
    if (onAddClick) {
      onAddClick();
    } else {
      // Default navigation to create page
      navigate(`/${moduleSlug}/create`);
    }
  }, [onAddClick, navigate, moduleSlug]);

  // Handle bulk delete (called from BulkActions component after confirmation)
  const handleBulkDelete = useCallback(
    async (selectedRows) => {
      const idsToDelete = selectedRows.map((r) => r.id);

      if (bulkDelete) {
        try {
          await bulkDelete(idsToDelete).unwrap();
          toast.success(`Successfully deleted ${idsToDelete.length} record(s)`);
          // Refetch data after delete
          if (fetchList) {
            fetchList(activeFilters || {});
          }
          // Clear row selection
          if (clearSelectionFn) {
            clearSelectionFn();
          }
        } catch (err) {
          console.error('Bulk delete failed:', err);
          toast.error('Failed to delete records');
        }
      }
    },
    [bulkDelete, fetchList, clearSelectionFn, activeFilters]
  );

  // Handle bulk action (approved, unapproved, lock, unlock, active, inactive)
  const handleBulkAction = useCallback(
    async (action, selectedRows) => {
      const ids = selectedRows.map((r) => r.id);

      try {
        // Map action to the appropriate API mutation
        switch (action) {
          case 'approved':
            if (bulkApprove) {
              await bulkApprove(ids).unwrap();
              toast.success(`Successfully approved ${ids.length} record(s)`);
            } else {
              toast.warning('Bulk approve not available for this module');
            }
            break;

          case 'unapproved':
            if (bulkUnapprove) {
              await bulkUnapprove(ids).unwrap();
              toast.success(`Successfully unapproved ${ids.length} record(s)`);
            } else {
              toast.warning('Bulk unapprove not available for this module');
            }
            break;

          case 'lock':
            if (bulkLock) {
              await bulkLock(ids).unwrap();
              toast.success(`Successfully locked ${ids.length} record(s)`);
            } else {
              toast.warning('Bulk lock not available for this module');
            }
            break;

          case 'unlock':
            if (bulkUnlock) {
              await bulkUnlock(ids).unwrap();
              toast.success(`Successfully unlocked ${ids.length} record(s)`);
            } else {
              toast.warning('Bulk unlock not available for this module');
            }
            break;

          case 'active':
            if (bulkActivate) {
              await bulkActivate(ids).unwrap();
              toast.success(`Successfully activated ${ids.length} record(s)`);
            } else {
              toast.warning('Bulk activate not available for this module');
            }
            break;

          case 'inactive':
            if (bulkDeactivate) {
              await bulkDeactivate(ids).unwrap();
              toast.success(`Successfully deactivated ${ids.length} record(s)`);
            } else {
              toast.warning('Bulk deactivate not available for this module');
            }
            break;

          default:
            console.log(`Unknown bulk action: ${action}`);
            toast.error('Unknown bulk action');
        }

        // Refetch data after bulk action (preserve active filters)
        if (fetchList) {
          fetchList(activeFilters || {});
        }
        // Clear row selection
        if (clearSelectionFn) {
          clearSelectionFn();
        }
      } catch (err) {
        console.error('Bulk action failed:', err);
        toast.error(err?.data?.message || `Failed to ${action} records`);
      }
    },
    [bulkActivate, bulkApprove, bulkUnapprove, bulkDeactivate, bulkLock, bulkUnlock, fetchList, clearSelectionFn, activeFilters]
  );

  // Get module display name for button
  const moduleDisplayName = useMemo(() => {
    if (addButtonLabel) return addButtonLabel;
    const name = currentModule?.module_name || moduleSlug || 'Record';
    // Convert to singular and capitalize
    return name.replace(/s$/, '').replace(/^\w/, (c) => c.toUpperCase());
  }, [addButtonLabel, currentModule?.module_name, moduleSlug]);

  // Show loading state
  const isLoading = isModuleLoading || isDataLoading;
  if (isLoading && !currentModuleDataForForm) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    );
  }

  // Handle filter button click
  const handleFilterClick = useCallback(() => {
    if (onFilterClick) {
      onFilterClick();
    } else {
      setIsFilterModalOpen(true);
    }
  }, [onFilterClick]);

  // Show error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-red-500">
        <p>Error loading data</p>
        <p className="text-sm mt-2">{error.message || 'Please try again later'}</p>
      </div>
    );
  }

  // Show message if no columns could be generated
  if (columns.length === 0 && !isModuleLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <p>No displayable fields found for this module.</p>
        <p className="text-sm mt-2">
          Ensure fields have <code className="bg-gray-100 px-1 rounded">display_def: true</code>
        </p>
      </div>
    );
  }

  return (
    <>
      <DataTable
        key={tableKey}
        data={tableData}
        columns={columns}
        rowIdKey="id"
        isLoading={isFetching}
        // Features
        enableRowSelection
        enableSorting
        enableMultiSort
        enableFiltering
        showColumnFilters={false}
        enableGlobalFilter
        enablePagination
        enableColumnResizing
        enableColumnVisibility
        enableColumnPinning
        initialColumnPinning={initialColumnPinning}
        enableExport
        // Add button in toolbar
        showAddButton={showAddButton}
        addButtonLabel={`Add ${moduleDisplayName}`}
        onAddClick={handleAddClick}
        // Filter button in toolbar
        showFilterButton={showFilterButton}
        filterButtonLabel={filterButtonLabel}
        onFilterClick={handleFilterClick}
        hasActiveFilters={!!activeFilters}
        onClearFilter={() => dispatch(clearFilterState())}
        // Pagination
        pageSize={100}
        pageSizeOptions={[25, 50, 100, 250, 500]}
        exportFileName={`${moduleSlug}_export`}
        maxHeight="calc(100vh - 280px)"
        // Events
        onRowClick={handleRowClick}
        // Selection
        onClearSelectionRef={setClearSelectionFn}
        // Bulk actions
        onBulkDelete={handleBulkDelete}
        onBulkAction={handleBulkAction}
        // Additional props
        {...tableProps}
      />

      {/* Filter Data */}
      <FilterData
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilter={(payload) => {
          dispatch(setActiveFilters(payload));
          setIsFilterModalOpen(false);
        }}
        onResetFilter={() => {
          dispatch(clearFilterState());
        }}
      />
    </>
  );
};

export default DynamicListPage;
