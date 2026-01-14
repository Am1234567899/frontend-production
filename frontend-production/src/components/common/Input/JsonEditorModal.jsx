import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import OverlayModal from '../OverlayModal';
import DynamicTabs from '../DynamicTabs';
import PrimaryButton from '../Button/PrimaryButton';
import classNames from 'classnames';

const JsonEditorModal = ({
    isOpen,
    onClose,
    value,
    onChange,
    title = 'Edit JSON',
}) => {
    const [activeTab, setActiveTab] = useState('Key-Value');
    const [keyValuePairs, setKeyValuePairs] = useState([]);
    const [rawJson, setRawJson] = useState('');
    const [error, setError] = useState('');

    const tabKeys = ['Key-Value', 'Raw JSON'];

    // Initialize state from value prop
    useEffect(() => {
        if (isOpen) {
            if (typeof value === 'object' && value !== null) {
                const pairs = Object.entries(value).map(([key, val]) => ({
                    key,
                    value: typeof val === 'object' ? JSON.stringify(val) : String(val),
                    id: Math.random().toString(36).slice(2, 11),
                }));
                setKeyValuePairs(pairs.length > 0 ? pairs : [{ key: '', value: '', id: Math.random().toString(36).slice(2, 11) }]);
                setRawJson(JSON.stringify(value, null, 2));
            } else if (typeof value === 'string') {
                try {
                    const parsed = JSON.parse(value);
                    const pairs = Object.entries(parsed).map(([key, val]) => ({
                        key,
                        value: typeof val === 'object' ? JSON.stringify(val) : String(val),
                        id: Math.random().toString(36).slice(2, 11),
                    }));
                    setKeyValuePairs(pairs.length > 0 ? pairs : [{ key: '', value: '', id: Math.random().toString(36).slice(2, 11) }]);
                    setRawJson(value);
                } catch {
                    setKeyValuePairs([{ key: '', value: '', id: Math.random().toString(36).slice(2, 11) }]);
                    setRawJson(value || '{}');
                }
            } else {
                setKeyValuePairs([{ key: '', value: '', id: Math.random().toString(36).slice(2, 11) }]);
                setRawJson('{}');
            }
            setError('');
        }
    }, [isOpen, value]);

    // Sync key-value pairs to raw JSON when tab changes to Raw JSON
    useEffect(() => {
        if (activeTab === 'Raw JSON') {
            const obj = {};
            keyValuePairs.forEach(pair => {
                if (pair.key.trim()) {
                    try {
                        obj[pair.key] = JSON.parse(pair.value);
                    } catch {
                        obj[pair.key] = pair.value;
                    }
                }
            });
            setRawJson(JSON.stringify(obj, null, 2));
        }
    }, [activeTab]);

    // Sync raw JSON to key-value pairs when tab changes to Key-Value
    useEffect(() => {
        if (activeTab === 'Key-Value') {
            try {
                const parsed = JSON.parse(rawJson);
                if (typeof parsed === 'object' && parsed !== null) {
                    const pairs = Object.entries(parsed).map(([key, val]) => ({
                        key,
                        value: typeof val === 'object' ? JSON.stringify(val) : String(val),
                        id: Math.random().toString(36).slice(2, 11),
                    }));
                    if (pairs.length > 0) {
                        setKeyValuePairs(pairs);
                    }
                }
                setError('');
            } catch {
                // Keep existing key-value pairs if JSON is invalid
            }
        }
    }, [activeTab]);

    const handleKeyChange = (id, newKey) => {
        setKeyValuePairs(pairs =>
            pairs.map(pair => pair.id === id ? { ...pair, key: newKey } : pair)
        );
    };

    const handleValueChange = (id, newValue) => {
        setKeyValuePairs(pairs =>
            pairs.map(pair => pair.id === id ? { ...pair, value: newValue } : pair)
        );
    };

    const handleAddPair = () => {
        setKeyValuePairs(pairs => [
            ...pairs,
            { key: '', value: '', id: Math.random().toString(36).slice(2, 11) }
        ]);
    };

    const handleRemovePair = (id) => {
        setKeyValuePairs(pairs => {
            const filtered = pairs.filter(pair => pair.id !== id);
            return filtered.length > 0 ? filtered : [{ key: '', value: '', id: Math.random().toString(36).slice(2, 11) }];
        });
    };

    const handleSave = () => {
        try {
            let result;
            if (activeTab === 'Key-Value') {
                result = {};
                keyValuePairs.forEach(pair => {
                    if (pair.key.trim()) {
                        try {
                            result[pair.key] = JSON.parse(pair.value);
                        } catch {
                            result[pair.key] = pair.value;
                        }
                    }
                });
            } else {
                result = JSON.parse(rawJson);
            }
            onChange(result);
            onClose();
        } catch (e) {
            setError('Invalid JSON format. Please check your input.');
        }
    };

    return (
        <OverlayModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            maxWidth="max-w-2xl"
        >
            {/* Tabs */}
            <div className="px-4 pt-3 border-b border-border_color dark:border-border_color_dark">
                <DynamicTabs
                    tabKeys={tabKeys}
                    activeTab={activeTab}
                    onSelect={setActiveTab}
                />
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-4">
                {activeTab === 'Key-Value' ? (
                    <div className="space-y-3">
                        {keyValuePairs.map((pair) => (
                            <div key={pair.id} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={pair.key}
                                    onChange={(e) => handleKeyChange(pair.id, e.target.value)}
                                    placeholder="Key"
                                    className={classNames(
                                        'flex-1 px-3 py-2 text-sm rounded-lg border',
                                        'bg-white dark:bg-dark-200',
                                        'text-gray-900 dark:text-gray-100',
                                        'border-border_color dark:border-border_color_dark',
                                        'focus:outline-none focus:border-primary-500',
                                        'placeholder:text-gray-400'
                                    )}
                                />
                                <input
                                    type="text"
                                    value={pair.value}
                                    onChange={(e) => handleValueChange(pair.id, e.target.value)}
                                    placeholder="Value"
                                    className={classNames(
                                        'flex-1 px-3 py-2 text-sm rounded-lg border',
                                        'bg-white dark:bg-dark-200',
                                        'text-gray-900 dark:text-gray-100',
                                        'border-border_color dark:border-border_color_dark',
                                        'focus:outline-none focus:border-primary-500',
                                        'placeholder:text-gray-400'
                                    )}
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemovePair(pair.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}

                        <PrimaryButton
                            variant="outline_2"
                            size="sm"
                            onClick={handleAddPair}
                        >
                            <Plus className="w-4 h-4" />
                            Add Field
                        </PrimaryButton>
                    </div>
                ) : (
                    <textarea
                        value={rawJson}
                        onChange={(e) => setRawJson(e.target.value)}
                        rows={12}
                        className={classNames(
                            'w-full px-3 py-2 text-sm font-mono rounded-lg border',
                            'bg-white dark:bg-dark-200',
                            'text-gray-900 dark:text-gray-100',
                            'border-border_color dark:border-border_color_dark',
                            'focus:outline-none focus:border-primary-500',
                            'placeholder:text-gray-400',
                            'resize-none'
                        )}
                        placeholder='{"key": "value"}'
                    />
                )}

                {error && (
                    <p className="mt-2 text-sm text-red-500">{error}</p>
                )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-4 py-3 border-t border-border_color dark:border-border_color_dark">
                <PrimaryButton variant="secondary" onClick={onClose}>
                    Cancel
                </PrimaryButton>
                <PrimaryButton variant="primary" onClick={handleSave}>
                    Save
                </PrimaryButton>
            </div>
        </OverlayModal>
    );
};

export default JsonEditorModal;
