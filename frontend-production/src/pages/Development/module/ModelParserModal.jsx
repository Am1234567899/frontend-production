import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import InputType1 from '../../../components/common/Input/InputType1';
import Select from '../../../components/forms/Select';
import DynamicTabs from '../../../components/common/DynamicTabs';
import { FIELD_TYPES } from '../utils/constants';
import { parseDjangoModel, validateParsedFields } from '../utils/djangoModelParser';

const ModelParserModal = ({ onClose, onApply }) => {
  const [modelCode, setModelCode] = useState('');
  const [parsedFields, setParsedFields] = useState({
    'One to One': [],
    'One to Many': [],
    'Many to Many': [],
  });
  const [activeTab, setActiveTab] = useState('One to One');
  const [isParsed, setIsParsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleParseModel = () => {
    if (!modelCode.trim()) {
      toast.error('Please paste Django model code');
      return;
    }

    setIsLoading(true);
    try {
      const groupedFields = parseDjangoModel(modelCode);
      const validation = validateParsedFields(groupedFields);

      if (!validation.valid) {
        toast.error(validation.error);
        setIsLoading(false);
        return;
      }

      setParsedFields(groupedFields);
      setIsParsed(true);

      const totalFields = Object.values(groupedFields).reduce((sum, arr) => sum + arr.length, 0);
      toast.success(`Successfully parsed ${totalFields} fields across all relation types`);
    } catch (error) {
      toast.error(error.message || 'Failed to parse model');
      console.error('Parse error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFieldChange = (index, fieldName, value) => {
    const updatedFields = { ...parsedFields };
    updatedFields[activeTab] = [...updatedFields[activeTab]];
    updatedFields[activeTab][index][fieldName] = value;
    setParsedFields(updatedFields);
  };

  const handleRemoveField = (index) => {
    const updatedFields = { ...parsedFields };
    updatedFields[activeTab] = updatedFields[activeTab].filter((_, i) => i !== index);
    setParsedFields(updatedFields);
    toast.success('Field removed');
  };

  const handleChoicesChange = (index, value) => {
    const choicesArray = value.split(',').map((opt) => opt.trim()).filter((opt) => opt);
    handleFieldChange(index, 'choices', choicesArray);
  };

  const handleApplyToForm = () => {
    const totalFields = Object.values(parsedFields).reduce((sum, arr) => sum + arr.length, 0);
    if (totalFields === 0) {
      toast.error('No fields to apply');
      return;
    }

    const relatedFieldTypes = ['related_field', 'related_field_params', 'related_field_multiselect'];
    const hasErrors = Object.values(parsedFields).some(fields =>
      fields.some(field =>
        relatedFieldTypes.includes(field.field_type) && !field.related_model?.trim()
      )
    );
    if (hasErrors) {
      toast.error('Please fill Related Field Name for all related field types');
      return;
    }

    const hasBooleanErrors = Object.values(parsedFields).some(fields =>
      fields.some(field =>
        field.field_type === 'boolean' &&
        (!field.options?.true?.trim() || !field.options?.false?.trim())
      )
    );
    if (hasBooleanErrors) {
      toast.error('Please fill True Label and False Label for all boolean field types');
      return;
    }

    onApply(parsedFields);
    toast.success(`${totalFields} fields added to configuration`);
    onClose();
  };

  const handleReset = () => {
    setModelCode('');
    setParsedFields({
      'One to One': [],
      'One to Many': [],
      'Many to Many': [],
    });
    setIsParsed(false);
  };

  const hasRelatedFieldErrors = () => {
    const relatedFieldTypes = ['related_field', 'related_field_params', 'related_field_multiselect'];
    return Object.values(parsedFields).some(fields =>
      fields.some(field =>
        relatedFieldTypes.includes(field.field_type) && !field.related_model?.trim()
      )
    );
  };

  const hasBooleanFieldErrors = () => {
    return Object.values(parsedFields).some(fields =>
      fields.some(field =>
        field.field_type === 'boolean' &&
        (!field.options?.true?.trim() || !field.options?.false?.trim())
      )
    );
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { opacity: 0, y: -100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 },
    },
    exit: {
      opacity: 0,
      y: -100,
      transition: { duration: 0.2, ease: 'easeOut' },
    },
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-start justify-center pt-10"
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/50"
          variants={backdropVariants}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative bg-white dark:bg-dark-100 rounded-lg shadow-xl max-w-[98vw] w-full max-h-[90vh] flex flex-col"
          variants={modalVariants}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-dark-200">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Generate Field Configuration from Django Model
            </h2>
            <button
              onClick={onClose}
              className="text-2xl text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
            >
              ×
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-4 overflow-y-auto flex-1">
            {!isParsed ? (
              // Step 1: Input Model Code
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Paste Django Model Code
                  </label>
                  <textarea
                    value={modelCode}
                    onChange={(e) => setModelCode(e.target.value)}
                    placeholder={`Paste your Django model code with CHOICES and relation comments...

Example:

STATUS_CHOICES = [('active','Active'), ('inactive','Inactive')]
CATEGORY_CHOICES = [('general','General'), ('damage','Damage')]

# -------- one-to-one --------
fieldName1 = models.CharField(max_length=120)
fieldName2 = models.CharField(max_length=50, unique=True)

# -------- one-to-many --------
fieldName3 = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
fieldName4 = models.CharField(max_length=20, choices=STATUS_CHOICES)

# -------- many-to-many --------
fieldName5 = models.ForeignKey(ModelA, on_delete=models.PROTECT)
fieldName6 = models.ForeignKey(ModelB, on_delete=models.PROTECT)

`}
                    className="w-full h-96 p-4 rounded-lg border border-gray-300 dark:border-dark-200 bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleParseModel}
                    disabled={isLoading || !modelCode.trim()}
                    className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Parsing...' : 'Parse & Preview'}
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 border border-gray-300 dark:border-dark-200 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-200 transition"
                  >
                    Clear
                  </button>
                </div>
              </div>
            ) : (
              // Step 2: Preview & Edit Parsed Fields
              <div className="space-y-4">
                {/* Tabs */}
                <div className="border-b border-gray-200 dark:border-dark-200">
                  <DynamicTabs
                    tabKeys={['One to One', 'One to Many', 'Many to Many'].map(
                      (tab) => `${tab} (${parsedFields[tab].length})`
                    )}
                    activeTab={`${activeTab} (${parsedFields[activeTab].length})`}
                    onSelect={(tab) => {
                      const tabName = tab.replace(/ \(\d+\)$/, '');
                      setActiveTab(tabName);
                    }}
                  />
                </div>

                {/* Fields Table */}
                <div className="overflow-x-auto max-h-[60vh] overflow-y-auto">
                  {parsedFields[activeTab].length > 0 ? (
                    <table className="w-full text-sm border-collapse">
                      <thead className="bg-gray-50 dark:bg-dark-200 sticky top-0 z-10">
                        <tr className="border-b border-gray-200 dark:border-dark-200">
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Order</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Field Name</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Display Name</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Field Type</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Max Length</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Related Field Name *</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Choices</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Mandatory</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">True Label *</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">False Label *</th>
                          <th className="text-left p-2 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {parsedFields[activeTab].map((field, index) => (
                          <tr
                            key={index}
                            className="border-b border-gray-200 dark:border-dark-200 hover:bg-gray-50 dark:hover:bg-dark-200"
                          >
                            <td className="p-2">{index + 1}</td>
                            <td className="p-2">
                              <InputType1
                                value={field.field_name}
                                onChange={(e) => handleFieldChange(index, 'field_name', e.target.value)}
                                className="min-w-[150px]"
                              />
                            </td>
                            <td className="p-2">
                              <InputType1
                                value={field.display_name}
                                onChange={(e) => handleFieldChange(index, 'display_name', e.target.value)}
                                className="min-w-[150px]"
                              />
                            </td>
                            <td className="p-2">
                              <Select
                                value={field.field_type}
                                onChange={(e) => handleFieldChange(index, 'field_type', e.target.value)}
                                options={FIELD_TYPES}
                                className="min-w-[150px]"
                              />
                            </td>
                            <td className="p-2">
                              <InputType1
                                type="number"
                                value={field.maxLength || ''}
                                onChange={(e) => handleFieldChange(index, 'maxLength', e.target.value)}
                                placeholder="Max Length"
                                className="min-w-20"
                              />
                            </td>
                            <td className="p-2">
                              <InputType1
                                value={field.related_model || ''}
                                onChange={(e) => handleFieldChange(index, 'related_model', e.target.value)}
                                placeholder="Related Field Name"
                                className="min-w-[140px]"
                                disabled={!['related_field', 'related_field_params', 'related_field_multiselect'].includes(field.field_type)}
                              />
                            </td>
                            <td className="p-2">
                              <InputType1
                                value={field.choices && Array.isArray(field.choices) && field.choices.length > 0
                                  ? JSON.stringify(field.choices)
                                  : ""}
                                onChange={(e) => handleChoicesChange(index, e.target.value)}
                                placeholder="Choices"
                                className="min-w-[120px]"
                                disabled
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="checkbox"
                                checked={field.mandatory}
                                onChange={(e) => handleFieldChange(index, 'mandatory', e.target.checked)}
                                className="rounded"
                              />
                            </td>
                            <td className="p-2">
                              <InputType1
                                value={field.options?.true || ''}
                                onChange={(e) => {
                                  const newOptions = { ...field.options, true: e.target.value };
                                  handleFieldChange(index, 'options', newOptions);
                                }}
                                placeholder="e.g., Active"
                                className="min-w-[100px]"
                                disabled={field.field_type !== 'boolean'}
                              />
                            </td>
                            <td className="p-2">
                              <InputType1
                                value={field.options?.false || ''}
                                onChange={(e) => {
                                  const newOptions = { ...field.options, false: e.target.value };
                                  handleFieldChange(index, 'options', newOptions);
                                }}
                                placeholder="e.g., Inactive"
                                className="min-w-[100px]"
                                disabled={field.field_type !== 'boolean'}
                              />
                            </td>
                            <td className="p-2">
                              <button
                                onClick={() => handleRemoveField(index)}
                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors cursor-pointer"
                                title="Remove field"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      No fields in {activeTab}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 dark:border-dark-200">
            {isParsed && (
              <>
                <button
                  onClick={() => setIsParsed(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-dark-200 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-200 transition"
                >
                  Back to Edit
                </button>
                <button
                  onClick={handleApplyToForm}
                  disabled={Object.values(parsedFields).reduce((sum, arr) => sum + arr.length, 0) === 0 || hasRelatedFieldErrors() || hasBooleanFieldErrors()}
                  className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Apply to Form ({Object.values(parsedFields).reduce((sum, arr) => sum + arr.length, 0)} fields)
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 dark:border-dark-200 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-200 transition"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ModelParserModal;
