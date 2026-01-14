import { useState, useMemo, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { format } from 'date-fns';
import { Search, ChevronDown, Bold, Italic, Underline, Send, MessageSquare } from 'lucide-react';
import classNames from 'classnames';
import { useGetCommentsQuery, useCreateCommentMutation } from '../api/commentHistoryApi';
import { selectCurrentModule } from '../../../store/slices/currentModuleDataSlice';

const COLORS = [
  { name: 'Red', value: '#ef4444' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Yellow', value: '#eab308' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Pink', value: '#ec4899' },
];

const CommentSection = ({ id }) => {
  const [comment, setComment] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#ec4899');
  const editorRef = useRef(null);
  const colorPickerRef = useRef(null);

  const currentModule = useSelector(selectCurrentModule);

  console.log("currentModule=========>", currentModule)
  const serviceName = currentModule?.service_name || '';
  const moduleSlug = currentModule?.module_slug || '';

  // Close color picker on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (colorPickerRef.current && !colorPickerRef.current.contains(e.target)) {
        setShowColorPicker(false);
      }
    };
    if (showColorPicker) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showColorPicker]);

  const { data: comments, isLoading, refetch } = useGetCommentsQuery(
    { id, serviceName, moduleSlug },
    { skip: !id || !serviceName || !moduleSlug }
  );

  const [createComment, { isLoading: isSubmitting }] = useCreateCommentMutation();

  // Filter and sort comments
  const filteredComments = useMemo(() => {
    let result = Array.isArray(comments) ? [...comments] : [];

    // Filter by search
    if (searchQuery) {
      result = result.filter((c) =>
        c.comment?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.created_by?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort by date
    result.sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [comments, searchQuery, sortOrder]);

  // Apply formatting using execCommand (WYSIWYG)
  const applyFormatting = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  // Apply color to selected text
  const applyColor = (color) => {
    document.execCommand('foreColor', false, color);
    setSelectedColor(color);
    setShowColorPicker(false);
    editorRef.current?.focus();
  };

  // Handle submit
  const handleSubmit = async () => {
    const content = editorRef.current?.innerHTML || '';
    if (!content.trim() || content === '<br>' || isSubmitting) return;

    try {
      await createComment({ id, comment: content, serviceName, moduleSlug }).unwrap();
      if (editorRef.current) {
        editorRef.current.innerHTML = '';
      }
      setComment('');
      refetch();
    } catch (error) {
      console.error('Failed to create comment:', error);
    }
  };

  // Handle key down in editor
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Handle input in contenteditable
  const handleInput = () => {
    setComment(editorRef.current?.innerHTML || '');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Search & Sort Bar */}
      <div className="px-4 py-3 border-b border-border_color dark:border-border_color_dark">
        <div className="flex gap-2">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search comments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={classNames(
                'w-full pl-9 pr-3 py-2 rounded-lg border',
                'border-border_color dark:border-border_color_dark',
                'bg-white dark:bg-dark-100',
                'text-sm text-gray-900 dark:text-gray-100',
                'placeholder:text-gray-400 dark:placeholder:text-gray-500',
                'focus:outline-none focus:border-primary-500'
              )}
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className={classNames(
                'flex items-center gap-1 px-3 py-2 rounded-lg border',
                'border-border_color dark:border-border_color_dark',
                'bg-white dark:bg-dark-100',
                'text-sm text-gray-700 dark:text-gray-300',
                'hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors cursor-pointer'
              )}
            >
              {sortOrder === 'newest' ? 'Newest' : 'Oldest'}
              <ChevronDown className="w-4 h-4" />
            </button>

            {showSortDropdown && (
              <div className="absolute right-0 mt-1 w-32 py-1 bg-white dark:bg-dark-100 rounded-lg border border-border_color dark:border-border_color_dark shadow-lg z-10">
                <button
                  onClick={() => { setSortOrder('newest'); setShowSortDropdown(false); }}
                  className={classNames(
                    'w-full px-3 py-2 text-left text-sm cursor-pointer',
                    'hover:bg-gray-50 dark:hover:bg-dark-200',
                    sortOrder === 'newest' ? 'text-primary-500' : 'text-gray-700 dark:text-gray-300'
                  )}
                >
                  Newest First
                </button>
                <button
                  onClick={() => { setSortOrder('oldest'); setShowSortDropdown(false); }}
                  className={classNames(
                    'w-full px-3 py-2 text-left text-sm cursor-pointer',
                    'hover:bg-gray-50 dark:hover:bg-dark-200',
                    sortOrder === 'oldest' ? 'text-primary-500' : 'text-gray-700 dark:text-gray-300'
                  )}
                >
                  Oldest First
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredComments.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500 py-8">
            <MessageSquare className="w-12 h-12 mb-2 opacity-50" />
            <p>{searchQuery ? 'No matching comments' : 'No comments yet'}</p>
          </div>
        ) : (
          filteredComments.map((c, index) => (
            <div
              key={c.id || index}
              className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {c.created_by || 'Anonymous'}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {format(new Date(c.created_at), 'dd/MM/yyyy hh:mm a')}
                </span>
              </div>
              <div
                className="text-sm text-gray-700 dark:text-gray-300"
                dangerouslySetInnerHTML={{ __html: c.comment }}
              />
            </div>
          ))
        )}
      </div>

      {/* Comment Input */}
      <div className="px-4 py-3 border-t border-border_color dark:border-border_color_dark bg-gray-50 dark:bg-dark-200">
        {/* Formatting Toolbar */}
        <div className="flex gap-1 mb-2">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormatting('bold')}
            className="p-1.5 rounded transition-colors cursor-pointer text-gray-500 hover:bg-gray-200 dark:hover:bg-dark-100"
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormatting('italic')}
            className="p-1.5 rounded transition-colors cursor-pointer text-gray-500 hover:bg-gray-200 dark:hover:bg-dark-100"
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => applyFormatting('underline')}
            className="p-1.5 rounded transition-colors cursor-pointer text-gray-500 hover:bg-gray-200 dark:hover:bg-dark-100"
            title="Underline"
          >
            <Underline className="w-4 h-4" />
          </button>

          {/* Color Picker */}
          <div className="relative" ref={colorPickerRef}>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="p-1.5 rounded transition-colors cursor-pointer text-gray-500 hover:bg-gray-200 dark:hover:bg-dark-100"
              title="Text color"
            >
              <span className="flex flex-col items-center">
                <span className="text-sm font-bold leading-none">A</span>
                <span
                  className="w-4 h-1 rounded-sm mt-0.5"
                  style={{ backgroundColor: selectedColor }}
                />
              </span>
            </button>

            {showColorPicker && (
              <div className="absolute bottom-full left-0 mb-1 p-2 bg-white dark:bg-dark-100 rounded-lg border border-border_color dark:border-border_color_dark shadow-lg z-10">
                <div className="flex gap-1">
                  {COLORS.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => applyColor(color.value)}
                      className="w-6 h-6 rounded cursor-pointer hover:scale-110 transition-transform"
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Editor and Submit */}
        <div className="flex gap-2">
          <div
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            data-placeholder="Add a comment..."
            className={classNames(
              'flex-1 px-3 py-2 rounded-lg border min-h-[60px] max-h-[120px] overflow-y-auto',
              'border-border_color dark:border-border_color_dark',
              'bg-white dark:bg-dark-100',
              'text-sm text-gray-900 dark:text-gray-100',
              'focus:outline-none focus:border-primary-500',
              'empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 empty:before:dark:text-gray-500'
            )}
          />
          <button
            onClick={handleSubmit}
            disabled={!comment.trim() || comment === '<br>' || isSubmitting}
            className={classNames(
              'px-4 py-2 rounded-lg transition-colors cursor-pointer self-end',
              'bg-primary-500 text-white',
              'hover:bg-primary-600',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentSection;
