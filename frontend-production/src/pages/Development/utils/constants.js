export const FIELD_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'related_field', label: 'Related Field' },
  { value: 'related_field_params', label: 'Related Field Params' },
  { value: 'related_field_multiselect', label: 'Related Field Multiselect' },
  { value: 'boolean', label: 'Boolean' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'date', label: 'Date' },
  { value: 'date_time', label: 'Date Time' },
  { value: 'float', label: 'Float' },
  { value: 'number', label: 'Number' },
  { value: 'email', label: 'Email' },
  { value: 'mobile_number', label: 'Mobile Number' },
  { value: 'json', label: 'Json' },
  { value: 'choices', label: 'Choices' },
  { value: 'choicesRadio', label: 'Choices Radio' },
  { value: 'objectJson', label: 'ObjectJson' },
  { value: 'image_file', label: 'Image/Photos' },
  { value: 'file', label: 'File' },
  { value: 'multiselect_array', label: 'Multi Select Array' },
];

export const LOOKUP_EXPRESSIONS = {
  text: [
    { value: 'contains', label: 'Contains' },
    { value: 'icontains', label: 'Contains (Case-Sensitive)' },
    { value: 'exact', label: 'Equal' },
    { value: 'iexact', label: 'Equal (Case-Insensitive)' },
    { value: 'startswith', label: 'Start With' },
    { value: 'istartswith', label: 'Start With (Case-Insensitive)' },
    { value: 'endswith', label: 'Ends With' },
    { value: 'iendswith', label: 'Ends With (Case-Insensitive)' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  textarea: [
    { value: 'contains', label: 'Contains' },
    { value: 'icontains', label: 'Contains (Case-Sensitive)' },
    { value: 'exact', label: 'Equal' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  related_field: [
    { value: 'in', label: 'In' },
    { value: 'not_in', label: 'Not In' },
  ],
  related_field_params: [
    { value: 'in', label: 'In' },
    { value: 'not_in', label: 'Not In' },
  ],
  related_field_multiselect: [
    { value: 'in', label: 'In' },
    { value: 'not_in', label: 'Not In' },
  ],
  boolean: [
    { value: 'is', label: 'Is' },
    { value: 'is not', label: 'Is Not' },
  ],
  checkbox: [
    { value: 'is', label: 'Is' },
    { value: 'is not', label: 'Is Not' },
  ],
  date: [
    { value: 'range', label: 'Range' },
    { value: 'after', label: 'After' },
    { value: 'before', label: 'Before' },
    { value: 'equal', label: 'Equal' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  date_time: [
    { value: 'range', label: 'Range' },
    { value: 'after', label: 'After' },
    { value: 'before', label: 'Before' },
    { value: 'equal', label: 'Equal' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  float: [
    { value: 'exact', label: 'Equal' },
    { value: 'gt', label: 'Greater Than' },
    { value: 'gte', label: 'Greater Than or Equal' },
    { value: 'lt', label: 'Less Than' },
    { value: 'lte', label: 'Less Than or Equal' },
    { value: 'range', label: 'Range' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  number: [
    { value: 'exact', label: 'Equal' },
    { value: 'gt', label: 'Greater Than' },
    { value: 'gte', label: 'Greater Than or Equal' },
    { value: 'lt', label: 'Less Than' },
    { value: 'lte', label: 'Less Than or Equal' },
    { value: 'range', label: 'Range' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  email: [
    { value: 'contains', label: 'Contains' },
    { value: 'exact', label: 'Equal' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  mobile_number: [
    { value: 'contains', label: 'Contains' },
    { value: 'exact', label: 'Equal' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  json: [
    { value: 'contains', label: 'Contains' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  choices: [
    { value: 'in', label: 'In' },
    { value: 'not_in', label: 'Not In' },
    { value: 'exact', label: 'Equal' },
  ],
  choicesRadio: [
    { value: 'in', label: 'In' },
    { value: 'not_in', label: 'Not In' },
    { value: 'exact', label: 'Equal' },
  ],
  multiselect_array: [
    { value: 'contains', label: 'Contains' },
    { value: 'overlap', label: 'Overlap' },
  ],
  objectJson: [
    { value: 'contains', label: 'Contains' },
    { value: 'isnull', label: 'Is Empty' },
  ],
  image_file: [
    { value: 'isnull', label: 'Is Empty' },
  ],
  file: [
    { value: 'isnull', label: 'Is Empty' },
  ],
};
export const RELATIONSHIP_TYPES = ['One to One', 'One to Many', 'Many to Many'];

export const lookUpExpressionsUtility = {
  contains: 'Contains',
  icontains: 'Contains (Case-Sensitive)',
  exact: 'Equal',
  iexact: 'Equal (Case-Insensitive)',
  startswith: 'Start With',
  istartswith: 'Start With (Case-Insensitive)',
  endswith: 'Ends With',
  iendswith: 'Ends With (Case-Insensitive)',
  isnull: 'Is Empty',
  in: 'In',
  not_in: 'Not In',
  is: 'Is',
  'is not': 'Is Not',
  range: 'Range',
  after: 'After',
  before: 'Before',
  equal: 'Equal',
  gt: 'Greater Than',
  gte: 'Greater Than or Equal',
  lt: 'Less Than',
  lte: 'Less Than or Equal',
  contains_array: 'Contains',
  overlap: 'Overlap',
};
export const getLookupExpressionsForFieldType = (fieldType) => {
  const expressions = LOOKUP_EXPRESSIONS[fieldType] || [];
  return expressions.map((exp) => exp.value);
};

export const createNewField = (orderIndex = 1) => ({
  display_name: '',
  field_type: '',
  locked: false,
  display_def: true,
  read_only: false,
  mandatory: false,
  is_system_generated: false,
  unique: false,
  isHyperLink: false,
  left_pin: false,
  right_pin: false,
  options: [],
  options_cache: {},
  related_field_name: '',
  form_order_index: orderIndex,
  list_view_order_index: orderIndex,
  look_up_expressions: [],
  minWidth: '',
  maxWidth: '',
  maxLength: '',
  category: '',
  pararent_key: '',
  additional_label: '',
  description: '',
  isModified: true,
});





//--------------------------- RenderBasicDetails Constant -------------------------

// Endpoint field configuration
export const EndPointFieldConfig = [
  {
    name: "method_names",
    label: "Name",
    type: "choices",
    placeholder: "End Point For",
    options: [
      { label: "Full CRUD", value: 'crud' },
      { label: "Add Comments", value: "add_comments" },
      { label: "Update Comments", value: "update_comments" },
      { label: "Delete Comments", value: "delete_comments" },
      { label: "List Comments", value: "list_comments" },
      { label: "Get History", value: "get_history" },
      { label: "Get Version Details", value: "get_version_details" },
      { label: "Bulk Delete", value: "bulk_delete" },
      { label: "Bulk Activate", value: "bulk_activate" },
      { label: "Bulk Deactivate", value: "bulk_deactivate" },
      { label: "Bulk Approve", value: "bulk_approve" },
      { label: "Bulk Unapprove", value: "bulk_unapprove" },
      { label: "Bulk Lock", value: "bulk_lock" },
      { label: "Bulk Unlock", value: "bulk_unlock" },
      { label: "Bulk Create", value: "bulk_create" },
      { label: "Bulk Update", value: "bulk_Update" },
      { label: "Bulk Restore", value: "bulk_Update" },
      { label: "Custom List", value: "custom_list" },
      { label: "Export", value: "export" },
      { label: "Dropdown", value: "dropdown" },
      { label: "Conditional Dropdown", value: "conditional_dropdown" },


    ],
  },
  {
    name: "path",
    label: "URL",
    type: "text",
    placeholder: "Enter End Point URL",
  },
  {
    name: "methods",
    label: "Method",
    type: "choices",
    placeholder: "Select Method",
    options: [
      { value: "All", label: "All Method" },
      { value: "GET", label: "GET" },
      { value: "POST", label: "POST" },
      { value: "PUT", label: "PUT" },
      { value: "DELETE", label: "DELETE" },
      { value: "PATCH", label: "PATCH" },
    ],
  },
];

