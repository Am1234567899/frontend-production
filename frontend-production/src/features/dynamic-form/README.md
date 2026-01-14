# Dynamic Form System Documentation

A comprehensive React form framework built on **Formik** for dynamic form generation with support for tabbed layouts, repeating rows, and nested data structures.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Component Hierarchy](#component-hierarchy)
3. [TabbedFormFields](#tabbedformfields)
4. [OneToOneFields](#onetoonefields)
5. [OneToManyFields](#onetomanyfields)
6. [ManyToManyFields](#manytomanyfields)
7. [Field Configuration](#field-configuration)
8. [Helper Functions & Hooks](#helper-functions--hooks)
9. [Complete Examples](#complete-examples)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FORMIK CONTEXT                                  │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                        TabbedFormFields                              │    │
│  │  ┌─────────────────────────────────────────────────────────────┐    │    │
│  │  │  CategoryTabs    [Tab1] [Tab2] [Tab3] [Tab4]                 │    │    │
│  │  └─────────────────────────────────────────────────────────────┘    │    │
│  │                                                                      │    │
│  │  ┌─────────────────────────────────────────────────────────────┐    │    │
│  │  │  Ghost Card (O2O Fields)                                     │    │    │
│  │  │  ┌─────────────────────────────────────────────────────┐    │    │    │
│  │  │  │  OneToOneFields (Grid Layout)                        │    │    │    │
│  │  │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐                │    │    │    │
│  │  │  │  │ Field 1 │ │ Field 2 │ │ Field 3 │                │    │    │    │
│  │  │  │  └─────────┘ └─────────┘ └─────────┘                │    │    │    │
│  │  │  │  ┌─────────┐ ┌─────────┐                            │    │    │    │
│  │  │  │  │ Field 4 │ │ Field 5 │                            │    │    │    │
│  │  │  │  └─────────┘ └─────────┘                            │    │    │    │
│  │  │  └─────────────────────────────────────────────────────┘    │    │    │
│  │  └─────────────────────────────────────────────────────────────┘    │    │
│  │                                                                      │    │
│  │  ┌─────────────────────────────────────────────────────────────┐    │    │
│  │  │  Ghost Card (O2M Fields)                                     │    │    │
│  │  │  ┌─────────────────────────────────────────────────────┐    │    │    │
│  │  │  │  OneToManyFields (Table Layout)                      │    │    │    │
│  │  │  │  ┌────┬─────────┬─────────┬─────────┬─────────┐     │    │    │    │
│  │  │  │  │ #  │ Col 1   │ Col 2   │ Col 3   │ Actions │     │    │    │    │
│  │  │  │  ├────┼─────────┼─────────┼─────────┼─────────┤     │    │    │    │
│  │  │  │  │ 1  │ [input] │ [input] │ [input] │ ✓ ✕     │     │    │    │    │
│  │  │  │  │ 2  │ [input] │ [input] │ [input] │ ✏ 🗑    │     │    │    │    │
│  │  │  │  └────┴─────────┴─────────┴─────────┴─────────┘     │    │    │    │
│  │  │  │  [+ Add Row]                                         │    │    │    │
│  │  │  └─────────────────────────────────────────────────────┘    │    │    │
│  │  └─────────────────────────────────────────────────────────────┘    │    │
│  │                                                                      │    │
│  │  ┌─────────────────────────────────────────────────────────────┐    │    │
│  │  │  Navigation Buttons                                          │    │    │
│  │  │  [Cancel]                        [Previous] [Next/Submit]    │    │    │
│  │  └─────────────────────────────────────────────────────────────┘    │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
TabbedFormFields
├── CategoryTabs                    # Tab navigation
├── OneToOneFields                  # Grid-based single fields
│   └── RenderInputField            # Individual field renderer
├── OneToManyFields                 # Table-based repeating rows
│   ├── RenderInputField            # Cell inputs
│   └── ManyToManyFields            # Nested tables (optional)
│       └── RenderInputField        # Nested cell inputs
└── Navigation Buttons              # Previous/Next/Submit
```

### Data Flow Diagram

```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│   Field Config   │────▶│  TabbedFormFields │────▶│   Formik State   │
│   (JSON/API)     │     │   (Orchestrator)  │     │   (values)       │
└──────────────────┘     └──────────────────┘     └──────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
            ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
            │ O2O Fields  │ │ O2M Fields  │ │ M2M Fields  │
            │ (grid)      │ │ (table)     │ │ (nested)    │
            └─────────────┘ └─────────────┘ └─────────────┘
```

---

## TabbedFormFields

The master container that organizes fields into tabs with automatic category detection.

### Tab & Section Extraction

```
Category Format: "TabName" or "TabName_SectionName"

Examples:
┌─────────────────────────┬──────────────┬─────────────────┐
│ category                │ Tab          │ Section         │
├─────────────────────────┼──────────────┼─────────────────┤
│ "Personal Information"  │ Personal...  │ (none)          │
│ "Personal_Address"      │ Personal     │ Address         │
│ "Contact_Phone"         │ Contact      │ Phone           │
│ "" or undefined         │ Other        │ (none)          │
└─────────────────────────┴──────────────┴─────────────────┘
```

### Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `oneToOneFields` | `Array` | `[]` | O2O field configurations |
| `oneToManyFields` | `Array` | `[]` | O2M field configurations |
| `oneToManyFieldName` | `string` | `'onetomany_data'` | Formik array name for O2M |
| `currentModuleData` | `object` | `{}` | Module metadata |
| `isEditing` | `boolean` | `false` | Edit mode flag |
| `readOnlyFields` | `Array` | `[]` | Read-only field names |
| `gridClass` | `string` | `'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'` | Grid layout |
| `handleFieldVisibility` | `function` | `() => false` | Field visibility control |
| `onCustomChangeCallback` | `function` | `() => {}` | Change callback |
| `labelWidth` | `number` | `120` | Label width (px) |
| `inputWidth` | `string` | `'200px'` | Input width |
| `defaultTab` | `string` | `''` | Initial tab |
| `tabsClassName` | `string` | `''` | Tabs container class |
| `showAllErrorsOnSubmit` | `boolean` | `false` | Show all errors |
| `fieldLayoutConfig` | `object` | `{}` | Layout customization |
| `showNavButtons` | `boolean` | `false` | Show nav buttons |
| `onCancel` | `function` | `() => {}` | Cancel callback |
| `submitLabel` | `string` | `'Submit'` | Submit button text |
| `cancelLabel` | `string` | `'Cancel'` | Cancel button text |
| `nextLabel` | `string` | `'Next'` | Next button text |
| `previousLabel` | `string` | `'Previous'` | Previous button text |

### Sidebar Layout Feature

```
fieldLayoutConfig={{
  sidebarField: 'photo',              // Field for sidebar
  sidebarWidth: '200px',              // Sidebar width
  sidebarTabs: ['Personal Information'], // Tabs with sidebar
  fieldClasses: {                     // Custom field classes
    'description': 'col-span-2',
  },
}}

Result:
┌─────────────────────────────────────────────────────────┐
│ Personal Information Tab                                 │
├─────────────┬───────────────────────────────────────────┤
│             │  ┌─────────┐ ┌─────────┐ ┌─────────┐     │
│   [Photo]   │  │ Field 1 │ │ Field 2 │ │ Field 3 │     │
│   200px     │  └─────────┘ └─────────┘ └─────────┘     │
│             │  ┌─────────┐ ┌─────────┐                 │
│             │  │ Field 4 │ │ Field 5 │                 │
│             │  └─────────┘ └─────────┘                 │
└─────────────┴───────────────────────────────────────────┘
```

### Usage

```jsx
import { TabbedFormFields } from '@/features/dynamic-form';

<TabbedFormFields
  oneToOneFields={o2oFields}
  oneToManyFields={o2mFields}
  oneToManyFieldName="line_items"
  currentModuleData={moduleData}
  isEditing={false}
  showNavButtons={true}
  fieldLayoutConfig={{
    sidebarField: 'photo',
    sidebarTabs: ['Personal Information'],
  }}
  handleFieldVisibility={(fieldName, values, context) => {
    return fieldName === 'discount' && !values.is_premium;
  }}
/>
```

---

## OneToOneFields

Renders fields in a responsive grid layout.

### Layout Diagram

```
gridClass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

Mobile (< md):           Tablet (md-lg):          Desktop (lg+):
┌─────────────────┐     ┌─────────┬─────────┐    ┌─────────┬─────────┬─────────┐
│ Field 1         │     │ Field 1 │ Field 2 │    │ Field 1 │ Field 2 │ Field 3 │
├─────────────────┤     ├─────────┼─────────┤    ├─────────┼─────────┼─────────┤
│ Field 2         │     │ Field 3 │ Field 4 │    │ Field 4 │ Field 5 │ Field 6 │
├─────────────────┤     └─────────┴─────────┘    └─────────┴─────────┴─────────┘
│ Field 3         │
└─────────────────┘
```

### Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `moduleFields` | `Array` | `[]` | Field configurations |
| `currentModuleData` | `object` | `{}` | Module metadata |
| `isEditing` | `boolean` | `false` | Edit mode |
| `readOnlyFields` | `Array` | `[]` | Read-only fields |
| `gridClass` | `string` | `'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'` | Grid classes |
| `handleFieldVisibility` | `function` | `() => false` | Visibility control |
| `onCustomChangeCallback` | `function` | `() => {}` | Change callback |
| `labelWidth` | `number` | `120` | Label width |
| `inputWidth` | `string` | `'200px'` | Input width |
| `showAllErrorsOnSubmit` | `boolean` | `false` | Show errors |
| `fieldLayoutConfig` | `object` | `{}` | Field classes |

### Custom Field Widths

```jsx
fieldLayoutConfig={{
  fieldClasses: {
    'description': 'col-span-full',    // Full width
    'address': 'col-span-2',           // 2 columns
    'zip_code': 'col-span-1',          // 1 column
  }
}}
```

---

## OneToManyFields

Table-based repeating rows with add/remove functionality.

### Table Layout

```
┌────────────────────────────────────────────────────────────────────┐
│ # │ Product     │ Quantity │ Price    │ Total    │ Actions        │
├───┼─────────────┼──────────┼──────────┼──────────┼────────────────┤
│ 1 │ [Dropdown▼] │ [10    ] │ [$50.00] │ [$500]   │ [✓] [✕]        │ ◄─ Editing
├───┼─────────────┼──────────┼──────────┼──────────┼────────────────┤
│ 2 │ Widget B    │ 5        │ $25.00   │ $125     │ [✏] [🗑]       │ ◄─ Readonly
├───┼─────────────┼──────────┼──────────┼──────────┼────────────────┤
│ 3 │ Widget C    │ 2        │ $100.00  │ $200     │ [✏] [🗑]       │ ◄─ Readonly
└───┴─────────────┴──────────┴──────────┴──────────┴────────────────┘
                                                    [+ Add Row]
```

### Row State Machine

```
┌─────────────────────────────────────────────────────────────────┐
│                        CREATE MODE                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────┐    Click Add    ┌──────────┐                     │
│   │ Empty    │ ───────────────▶│ Row 1    │                     │
│   │ Table    │                 │ Editable │                     │
│   └──────────┘                 └────┬─────┘                     │
│                                     │                           │
│                          ┌──────────┴──────────┐                │
│                          ▼                      ▼                │
│                    Click [✓]              Click [✕]             │
│                          │                      │                │
│                          ▼                      ▼                │
│                   ┌──────────┐           ┌──────────┐           │
│                   │ Row 1    │           │ Revert   │           │
│                   │ Readonly │           │ Changes  │           │
│                   └──────────┘           └──────────┘           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         EDIT MODE                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────┐    Click [✏]    ┌──────────┐                     │
│   │ Row      │ ───────────────▶│ Row      │                     │
│   │ Readonly │                 │ Editable │                     │
│   └──────────┘                 └────┬─────┘                     │
│        ▲                            │                           │
│        │             ┌──────────────┴──────────────┐            │
│        │             ▼                              ▼            │
│        │       Click [✓]                      Click [✕]         │
│        │             │                              │            │
│        └─────────────┴──────────────────────────────┘            │
│              (Save changes)              (Restore original)      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `moduleFields` | `Array` | `[]` | Column field configs |
| `fieldName` | `string` | `''` | Formik array field name |
| `currentModuleData` | `object` | `{}` | Module metadata |
| `isEditing` | `boolean` | `false` | Edit mode |
| `disableAddRemoveButtons` | `boolean` | `false` | Disable add/remove |
| `onBeforeAddRow` | `function` | `null` | Pre-add validation |
| `onCustomChangeCallback` | `function` | `() => {}` | Change callback |
| `conditionalMandatory` | `boolean` | `false` | All mandatory if any data |
| `showAllErrorsOnSubmit` | `boolean` | `false` | Show all errors |

### Validation Flow

```
User clicks [+ Add Row]
        │
        ▼
┌───────────────────┐     No      ┌───────────────────┐
│ Has existing rows?│────────────▶│ Add empty row     │
└───────────────────┘             └───────────────────┘
        │ Yes
        ▼
┌───────────────────┐     Pass    ┌───────────────────┐
│ Validate last row │────────────▶│ Add empty row     │
│ mandatory fields  │             └───────────────────┘
└───────────────────┘
        │ Fail
        ▼
┌───────────────────┐
│ Show toast error: │
│ "Please fill      │
│ required fields"  │
└───────────────────┘
```

### Usage

```jsx
import { OneToManyFields } from '@/features/dynamic-form';

<OneToManyFields
  moduleFields={lineItemFields}
  fieldName="line_items"
  currentModuleData={moduleData}
  isEditing={isEditMode}
  conditionalMandatory={true}
  onBeforeAddRow={(dataList) => {
    if (dataList.length >= 10) {
      toast.error('Maximum 10 items allowed');
      return false;
    }
    return true;
  }}
/>
```

---

## ManyToManyFields

Nested tables inside O2M rows for deeply nested data.

### Nested Structure

```
OneToManyFields (Orders)
├── Row 1: Order #101
│   └── ManyToManyFields (Line Items)
│       ├── Item 1: Product A × 5
│       └── Item 2: Product B × 3
│
├── Row 2: Order #102
│   └── ManyToManyFields (Line Items)
│       └── Item 1: Product C × 10
│
└── Row 3: Order #103
    └── ManyToManyFields (Line Items)
        ├── Item 1: Product A × 2
        ├── Item 2: Product D × 1
        └── Item 3: Product E × 7
```

### Field Path Resolution

```
Parent: orders[2]
Child:  line_items[1]
Field:  product_name

Full Path: orders[2].line_items[1].product_name
           ─────────────────────────────────────
           │           │          │      │
           │           │          │      └── Field name
           │           │          └── Child row index
           │           └── Child array name
           └── Parent path (from parentFieldName + parentIndex)
```

### Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `moduleFields` | `Array` | `[]` | Nested field configs |
| `fieldName` | `string` | `''` | M2M array field name |
| `parentFieldName` | `string` | `null` | Parent O2M field name |
| `parentIndex` | `number` | `null` | Parent row index |
| `currentModuleData` | `object` | `{}` | Module metadata |
| `isEditing` | `boolean` | `false` | Edit mode |
| `disableAddRemoveButtons` | `boolean` | `false` | Disable add/remove |
| `onCustomChangeCallback` | `function` | `() => {}` | Change callback |
| `conditionalMandatory` | `boolean` | `false` | Conditional mandatory |
| `showAllErrorsOnSubmit` | `boolean` | `false` | Show all errors |

### Usage

```jsx
// Inside O2M row rendering
<ManyToManyFields
  moduleFields={detailFields}
  fieldName="line_items"
  parentFieldName="orders"
  parentIndex={orderRowIndex}
  currentModuleData={moduleData}
  isEditing={isEditMode}
/>
```

---

## Field Configuration

### Field Object Structure

```javascript
{
  // Identity
  name: 'customer_name',              // Field name (required)
  fieldName: 'customer_name',         // Alternative name

  // Display
  display_name: 'Customer Name',      // Label text
  label: 'Customer Name',             // Alternative label
  placeholder: 'Enter customer name', // Placeholder

  // Type
  fieldType: 'text',                  // Field type (see below)
  field_type: 'text',                 // Alternative (from backend)

  // Validation
  mandatory: true,                    // Required field
  required: true,                     // Alternative required
  is_mandatory: true,                 // Alternative mandatory

  // State
  read_only: false,                   // Read-only field

  // Layout
  category: 'Personal Information',   // Tab grouping
  minWidth: 200,                      // Custom width (px)

  // For API dropdowns
  url: '/api/customers/',             // API endpoint
  related_field_name: 'name',         // Display field from response

  // For select/choices
  options: [                          // Static choices
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ],
}
```

### Field Types

```
┌──────────────────────────┬───────────────────────────────────────┐
│ Type                     │ Description                           │
├──────────────────────────┼───────────────────────────────────────┤
│ text, string             │ Text input                            │
│ number, integer, float   │ Numeric input                         │
│ date                     │ Date picker (YYYY-MM-DD)              │
│ datetime                 │ DateTime picker                       │
│ boolean, checkbox        │ Checkbox/toggle                       │
│ select, choices          │ Static dropdown                       │
│ textarea                 │ Multi-line text                       │
│ related_field            │ API dropdown (single select)          │
│ related_field_params     │ API dropdown with params              │
│ related_field_multiselect│ API dropdown (multi select)           │
└──────────────────────────┴───────────────────────────────────────┘
```

---

## Helper Functions & Hooks

### createEmptyRow(moduleFields)

Creates an empty row object with appropriate defaults.

```javascript
import { createEmptyRow } from '@/features/dynamic-form';

const emptyRow = createEmptyRow([
  { name: 'product_id', fieldType: 'related_field', related_field_name: 'name' },
  { name: 'quantity', fieldType: 'number' },
  { name: 'is_active', fieldType: 'boolean' },
]);

// Result:
// {
//   product_id: null,
//   product_id__name: '',
//   quantity: '',
//   is_active: false
// }
```

### validateRowRequiredFields(rowData, moduleFields, conditionalMandatory)

Validates mandatory fields in a row.

```javascript
import { validateRowRequiredFields } from '@/features/dynamic-form';

const { isValid, missingFields } = validateRowRequiredFields(
  rowData,
  moduleFields,
  false
);

if (!isValid) {
  console.log('Missing:', missingFields.join(', '));
}
```

### useEditingRows(isEditing)

Hook for managing row editing state.

```javascript
import { useEditingRows } from '@/features/dynamic-form';

const {
  editingRows,           // Array of editing row indices
  isRowEditing,          // (rowIndex) => boolean
  handleEditClick,       // (rowIndex, currentData) => void
  handleTickClick,       // (rowIndex) => void
  handleCrossClick,      // (rowIndex) => originalData
  addEditingRow,         // (rowIndex) => void
  removeEditingRow,      // (rowIndex) => void
} = useEditingRows(isEditing);
```

---

## Complete Examples

### Basic Form with Tabs

```jsx
import { useMemo } from 'react';
import { Formik, Form } from 'formik';
import { TabbedFormFields, createEmptyRow } from '@/features/dynamic-form';

function ProductForm({ isEditing, initialData }) {
  const o2oFields = [
    { name: 'name', display_name: 'Product Name', fieldType: 'text',
      category: 'Basic', mandatory: true },
    { name: 'sku', display_name: 'SKU', fieldType: 'text',
      category: 'Basic', mandatory: true },
    { name: 'price', display_name: 'Price', fieldType: 'number',
      category: 'Basic' },
    { name: 'description', display_name: 'Description', fieldType: 'textarea',
      category: 'Details' },
  ];

  const o2mFields = [
    { name: 'variant_name', display_name: 'Variant', fieldType: 'text',
      category: 'Variants', mandatory: true },
    { name: 'stock', display_name: 'Stock', fieldType: 'number',
      category: 'Variants' },
  ];

  const initialValues = useMemo(() => ({
    ...createEmptyRow(o2oFields),
    variants: o2mFields.length > 0 ? [createEmptyRow(o2mFields)] : [],
    ...initialData,
  }), []);

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={(values) => console.log(values)}
      enableReinitialize
    >
      <Form>
        <TabbedFormFields
          oneToOneFields={o2oFields}
          oneToManyFields={o2mFields}
          oneToManyFieldName="variants"
          isEditing={isEditing}
          showNavButtons={true}
          submitLabel={isEditing ? 'Update' : 'Create'}
        />
      </Form>
    </Formik>
  );
}
```

### Form with Sidebar Layout

```jsx
<TabbedFormFields
  oneToOneFields={[
    { name: 'photo', display_name: 'Photo', fieldType: 'image',
      category: 'Personal Information' },
    { name: 'first_name', display_name: 'First Name', fieldType: 'text',
      category: 'Personal Information', mandatory: true },
    { name: 'last_name', display_name: 'Last Name', fieldType: 'text',
      category: 'Personal Information', mandatory: true },
    { name: 'email', display_name: 'Email', fieldType: 'text',
      category: 'Contact' },
  ]}
  fieldLayoutConfig={{
    sidebarField: 'photo',
    sidebarWidth: '200px',
    sidebarTabs: ['Personal Information'],
  }}
  showNavButtons={true}
/>
```

### Form with Conditional Visibility

```jsx
<TabbedFormFields
  oneToOneFields={fields}
  handleFieldVisibility={(fieldName, values, context) => {
    // Hide discount field unless customer is premium
    if (fieldName === 'discount_percentage') {
      return !values.is_premium_customer;
    }

    // Hide internal notes in create mode
    if (fieldName === 'internal_notes') {
      return !context.isEditing;
    }

    return false; // Show by default
  }}
/>
```

### Nested M2M Structure

```jsx
// Order with Line Items, each Line Item has Discounts

const orderFields = [
  { name: 'order_number', fieldType: 'text', category: 'Order' },
  { name: 'customer_id', fieldType: 'related_field', category: 'Order' },
];

const lineItemFields = [
  { name: 'product_id', fieldType: 'related_field', mandatory: true },
  { name: 'quantity', fieldType: 'number', mandatory: true },
  { name: 'unit_price', fieldType: 'number' },
];

const discountFields = [
  { name: 'discount_type', fieldType: 'select' },
  { name: 'amount', fieldType: 'number' },
];

// Initial values structure:
const initialValues = {
  order_number: '',
  customer_id: null,
  line_items: [
    {
      product_id: null,
      quantity: '',
      unit_price: '',
      discounts: [
        { discount_type: '', amount: '' }
      ]
    }
  ]
};
```

---

## Best Practices

1. **Always use `createEmptyRow`** for initializing O2M data to ensure proper field defaults.

2. **Memoize field configurations** to prevent unnecessary re-renders.

3. **Use `fieldLayoutConfig.fieldClasses`** for custom column spans instead of inline styles.

4. **Implement `handleFieldVisibility`** for conditional fields rather than filtering the field array.

5. **Enable `showNavButtons`** for multi-tab forms to guide users through the form.

6. **Use `conditionalMandatory`** in O2M fields when you want to require all fields once any field has data.

7. **Provide meaningful `display_name`** for all fields to ensure good UX in error messages.
