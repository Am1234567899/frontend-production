/**
 * DataTable Usage Examples
 *
 * This file demonstrates various ways to use the DataTable component
 */

import { useState } from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import DataTable from './DataTable';
import {
  createTextColumn,
  createNumberColumn,
  createCurrencyColumn,
  createDateColumn,
  createBadgeColumn,
  createActionsColumn,
} from '../utils/columnHelpers';

// ============================================
// Example 1: Basic Usage
// ============================================
export const BasicExample = () => {
  const data = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'User' },
  ];

  const columns = [
    createTextColumn('name', 'Name'),
    createTextColumn('email', 'Email'),
    createTextColumn('role', 'Role'),
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      enablePagination={false}
    />
  );
};

// ============================================
// Example 2: With All Features
// ============================================
export const FullFeaturedExample = () => {
  const [selectedIds, setSelectedIds] = useState([]);

  const data = [
    { id: 1, name: 'John Doe', email: 'john@example.com', salary: 75000, department: 'Engineering', status: 'active', joinDate: '2023-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', salary: 82000, department: 'Design', status: 'active', joinDate: '2022-06-20' },
    { id: 3, name: 'Bob Wilson', email: 'bob@example.com', salary: 65000, department: 'Marketing', status: 'inactive', joinDate: '2021-11-10' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', salary: 90000, department: 'Engineering', status: 'active', joinDate: '2020-03-05' },
    { id: 5, name: 'Charlie Davis', email: 'charlie@example.com', salary: 72000, department: 'Sales', status: 'pending', joinDate: '2024-02-28' },
  ];

  const statusVariants = {
    active: { label: 'Active', variant: 'success' },
    inactive: { label: 'Inactive', variant: 'danger' },
    pending: { label: 'Pending', variant: 'warning' },
  };

  const columns = [
    createTextColumn('name', 'Name', { size: 180 }),
    createTextColumn('email', 'Email', { size: 220 }),
    createCurrencyColumn('salary', 'Salary'),
    {
      id: 'department',
      accessorKey: 'department',
      header: 'Department',
      filterType: 'select',
      filterOptions: [
        { value: 'Engineering', label: 'Engineering' },
        { value: 'Design', label: 'Design' },
        { value: 'Marketing', label: 'Marketing' },
        { value: 'Sales', label: 'Sales' },
      ],
    },
    createBadgeColumn('status', 'Status', statusVariants),
    createDateColumn('joinDate', 'Join Date'),
    createActionsColumn((row) => (
      <div className="flex gap-2">
        <button
          onClick={() => console.log('View', row)}
          className="p-1 text-blue-600 hover:text-blue-700"
        >
          <Eye className="w-4 h-4" />
        </button>
        <button
          onClick={() => console.log('Edit', row)}
          className="p-1 text-gray-600 hover:text-gray-700"
        >
          <Edit className="w-4 h-4" />
        </button>
        <button
          onClick={() => console.log('Delete', row)}
          className="p-1 text-red-600 hover:text-red-700"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    )),
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      rowIdKey="id"
      enableRowSelection
      enableSorting
      enableFiltering
      enablePagination
      enableColumnResizing
      enableColumnVisibility
      enableExport
      exportFileName="employees"
      onSelectionChange={setSelectedIds}
      onRowClick={(row) => console.log('Row clicked:', row)}
      bulkActions={[
        {
          label: 'Delete Selected',
          icon: Trash2,
          variant: 'danger',
          onClick: (rows) => console.log('Delete:', rows),
        },
      ]}
    />
  );
};

// ============================================
// Example 3: Server-Side Pagination
// ============================================
export const ServerSideExample = () => {
  const [tableState, setTableState] = useState({
    pageIndex: 0,
    pageSize: 10,
    sorting: [],
    columnFilters: [],
    globalFilter: '',
  });

  // Simulated API response
  const data = [];
  const totalCount = 100;
  const isLoading = false;
  const isFetching = false;

  const columns = [
    createTextColumn('name', 'Name'),
    createTextColumn('email', 'Email'),
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      serverSide
      totalCount={totalCount}
      isLoading={isLoading}
      isFetching={isFetching}
      onStateChange={setTableState}
      enableSorting
      enableFiltering
      enablePagination
    />
  );
};

// ============================================
// Example 4: With Row Expansion
// ============================================
export const ExpandableRowsExample = () => {
  const data = [
    {
      id: 1,
      name: 'Project Alpha',
      status: 'active',
      details: 'This is a detailed description of Project Alpha with all the relevant information.',
    },
    {
      id: 2,
      name: 'Project Beta',
      status: 'pending',
      details: 'Project Beta is currently in the planning phase.',
    },
  ];

  const columns = [
    createTextColumn('name', 'Project Name'),
    createTextColumn('status', 'Status'),
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      enableRowExpansion
      renderExpandedRow={(row) => (
        <div className="p-4 bg-gray-50 dark:bg-dark-200 rounded">
          <h4 className="font-medium mb-2">Project Details</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {row.details}
          </p>
        </div>
      )}
    />
  );
};

// ============================================
// Example 5: With Cell Editing
// ============================================
export const EditableCellsExample = () => {
  const [data, setData] = useState([
    { id: 1, name: 'Item 1', quantity: 10, price: 99.99 },
    { id: 2, name: 'Item 2', quantity: 5, price: 149.99 },
  ]);

  const columns = [
    {
      id: 'name',
      accessorKey: 'name',
      header: 'Name',
      enableEditing: true,
      editorType: 'text',
    },
    {
      id: 'quantity',
      accessorKey: 'quantity',
      header: 'Quantity',
      enableEditing: true,
      editorType: 'number',
      validate: (value) => {
        if (value < 0) return 'Quantity cannot be negative';
        return null;
      },
    },
    createCurrencyColumn('price', 'Price'),
  ];

  const handleCellEdit = (row, columnId, newValue, oldValue) => {
    console.log('Cell edited:', { row, columnId, newValue, oldValue });
    // Update data
    setData((prev) =>
      prev.map((item) =>
        item.id === row.id ? { ...item, [columnId]: newValue } : item
      )
    );
  };

  return (
    <DataTable
      data={data}
      columns={columns}
      enableCellEditing
      onCellEdit={handleCellEdit}
      enablePagination={false}
    />
  );
};

// ============================================
// Example 6: With Virtual Scrolling
// ============================================
export const VirtualScrollExample = () => {
  // Generate 10,000 rows
  const data = Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    score: Math.floor(Math.random() * 100),
  }));

  const columns = [
    createTextColumn('name', 'Name'),
    createTextColumn('email', 'Email'),
    createNumberColumn('score', 'Score'),
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      enableVirtualization
      maxHeight="400px"
      enablePagination={false}
    />
  );
};

// Default export with all examples
export default {
  BasicExample,
  FullFeaturedExample,
  ServerSideExample,
  ExpandableRowsExample,
  EditableCellsExample,
  VirtualScrollExample,
};
