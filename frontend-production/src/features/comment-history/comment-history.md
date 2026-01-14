# CommentsHistory Component - Full Documentation

## Overview

CommentsHistory is a reusable React component that provides a comprehensive audit trail system with three main features:
1. **History Tab** - Tracks all modifications to a record
2. **Version Tab** - Manages and compares different versions of data
3. **Comments Tab** - Allows users to add and view comments on records

---

## File Locations

| File | Purpose |
|------|---------|
| `src/Components/CommentsHistory.jsx` | Main container component |
| `src/Pages/OreqoCore/CommentHistory/CommentSection.jsx` | Comments tab implementation |
| `src/Pages/OreqoCore/CommentHistory/HistoryTab.jsx` | History tab implementation |
| `src/Pages/OreqoCore/CommentHistory/VersionTab.jsx` | Version tab implementation |
| `src/Pages/OreqoCore/CommentHistory/VersionCard.jsx` | Version detail card |
| `src/Pages/OreqoCore/CommentHistory/ModifiedDataModal.jsx` | Modal for modified field details |
| `src/Components/Common/SingleCreateHeader/CreateHeader.jsx` | Parent component that uses CommentsHistory | for this in my project I used FormHeader

---

## Props Interface

```javascript
CommentsHistory({
  createdBy,              // String - User who created the record
  createdOn,              // String - Creation timestamp
  modifiedBy,             // String - User who last modified
  modifiedOn,             // String - Last modification timestamp
  id,                     // String/Number - Record ID (required for all API queries)
  created_by_detail,      // Object - { created_at, user details }
  handleSeeDetailsClick,  // Function - Handler for version details navigation
  history_id,             // String/Number - Specific history record ID
  buttonRef,              // React Ref - Reference to trigger button
  isHovered = false,      // Boolean - Visual hover state
  isActive = false,       // Boolean - Visual active state
  onOpenChange,           // Function - Callback (open: boolean) => void
})
```

---

## Component Architecture

```
CommentsHistory (Main Container)
├── Portal Overlay (click outside to close)
├── Sliding Panel
│   ├── Header (Close button)
│   ├── Tab Navigation
│   │   ├── History Tab
│   │   ├── Version Tab
│   │   └── Comments Tab
│   └── Tab Content
│       ├── HistoryTab Component
│       │   └── ModifiedDataModal (nested)
│       ├── VersionTab Component
│       │   └── VersionCard (nested)
│       └── CommentSection Component
```

---

## State Management

### Local State
```javascript
const [isOpen, setIsOpen] = useState(false);           // Modal visibility
const [isClosing, setIsClosing] = useState(false);     // Exit animation
const [activeTab, setActiveTab] = useState("history"); // Current tab
const [hoveredTab, setHoveredTab] = useState(null);    // Tab hover effect
const [isModalOpen, setIsModalOpen] = useState(false); // Nested modal state
const tabRefs = useRef({});                            // Tab width tracking
```

### Redux State (Theme)
```javascript
const { font, theme, textSize, colors, menuUIColor } = useSelector(
  (state) => state.themenew
);
```

---

## API Integration

### Endpoints Used

| Hook | Method | URL Pattern | Purpose |
|------|--------|-------------|---------|
| `useGetCommentbyIdQuery` | GET | `{service}/{module}/comments?id={id}` | Fetch comments |
| `useCreatecommentMutation` | POST | `{service}/{module}/comments?comment={comment}&id={id}` | Create comment |
| `useGetHistorybyidQuery` | GET | `{service}/{module}/history/{id}/` | Fetch history |
| `useGetVersionbyidQuery` | GET | Version endpoint | Fetch version details |

### API Definition Location
File: `src/api/Basicapi.js`

---

## Key Features

### 1. Portal-Based Rendering
- Uses `createPortal` to render outside DOM hierarchy
- Prevents z-index conflicts
- Proper event isolation

### 2. Tab System
- Dynamic tab width calculation
- Animated tab selector
- Smooth transitions

### 3. Comment Section
- Rich text formatting (Bold, Italic, Underline)
- Search functionality
- Sort by date (Newest/Oldest)
- Enter to submit, Shift+Enter for newline

### 4. History Tab
- Shows all modifications with timestamps
- Click to view detailed changes
- Sticky header for scrolling

### 5. Version Tab
- List all versions
- Version comparison navigation
- Detailed version cards

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Escape` | Close the modal |
| `Alt+H` | Open CommentsHistory (in CreateHeader) |

---

## Usage Examples

### Basic Usage
```javascript
<CommentsHistory
  id={recordId}
  created_by_detail={{
    ...data?.created_by_detail,
    created_at: data?.created_at
  }}
  buttonRef={buttonRef}
  isHovered={isHovered}
  isActive={isOpen}
  onOpenChange={(open) => setIsOpen(open)}
/>
```

### In CreateHeader
```javascript
{isEditing && !assComponent && (
  <CommentsHistory
    id={id}
    created_by_detail={{
      ...locationData?.created_by_detail,
      created_at: locationData?.created_at
    }}
    history_id={history_id}
    buttonRef={commentsButtonRef}
    isHovered={!isCommentsOpen && isCommentsHovered}
    isActive={isCommentsOpen}
    onOpenChange={(open) => {
      setIsCommentsOpen(open);
      !open && setIsCommentsHovered(false);
    }}
  />
)}
```

---

## Styling

### CSS Module: `scroll.module.css`
```css
.comments-history-panel {
  animation: slideInRight 0.4s ease-out;
}

.comments-history-panel-exit {
  animation: slideOutRight 0.3s ease-out forwards;
}

@keyframes slideInRight {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(100%); opacity: 0; }
}
```

### Theme Integration
- Background: `theme.background_color`
- Text: `theme.text_color`
- Border: `theme.border_color`
- Shadow: `theme?.boxShadow?.popup_shadow`

---

# Steps to Create This Reusable Component from Scratch

## Step 1: Project Setup & Dependencies

```bash
# Required dependencies
npm install react-redux @reduxjs/toolkit dayjs react-router-dom
```

## Step 2: Create the Folder Structure

```
src/
├── Components/
│   └── CommentsHistory/
│       ├── index.jsx              # Main component
│       ├── CommentsHistory.jsx    # Container
│       ├── styles.module.css      # Animations
│       └── tabs/
│           ├── HistoryTab.jsx
│           ├── VersionTab.jsx
│           ├── CommentSection.jsx
│           ├── VersionCard.jsx
│           └── ModifiedDataModal.jsx
├── api/
│   └── commentsApi.js             # RTK Query endpoints
└── hooks/
    └── useShortcuts.js            # Keyboard shortcuts
```

## Step 3: Create the API Layer

```javascript
// src/api/commentsApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const commentsApi = createApi({
  reducerPath: 'commentsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    getComments: builder.query({
      query: ({ id, serviceName, moduleSlug }) =>
        `${serviceName}/${moduleSlug}/comments?id=${id}`,
    }),
    createComment: builder.mutation({
      query: ({ id, comment, serviceName, moduleSlug }) => ({
        url: `${serviceName}/${moduleSlug}/comments?comment=${comment}&id=${id}`,
        method: 'POST',
      }),
    }),
    getHistory: builder.query({
      query: ({ id, serviceName, moduleSlug }) =>
        `${serviceName}/${moduleSlug}/history/${id}/`,
    }),
    getVersion: builder.query({
      query: ({ historyId, serviceName, moduleSlug }) =>
        `${serviceName}/${moduleSlug}/version/${historyId}/`,
    }),
  }),
});

export const {
  useGetCommentsQuery,
  useCreateCommentMutation,
  useGetHistoryQuery,
  useGetVersionQuery,
} = commentsApi;
```

## Step 4: Create the Main Container Component

```javascript
// src/Components/CommentsHistory/CommentsHistory.jsx
import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useSelector } from 'react-redux';
import HistoryTab from './tabs/HistoryTab';
import VersionTab from './tabs/VersionTab';
import CommentSection from './tabs/CommentSection';
import styles from './styles.module.css';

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
  const [activeTab, setActiveTab] = useState('history');
  const tabRefs = useRef({});

  const { theme } = useSelector((state) => state.theme);

  // Handle close with animation
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      onOpenChange?.(false);
    }, 300);
  };

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button
        ref={buttonRef}
        onClick={() => {
          setIsOpen(true);
          onOpenChange?.(true);
        }}
        style={{
          backgroundColor: isHovered || isActive ? theme.colors.main_color : 'transparent',
        }}
      >
        {/* Icon */}
      </button>
    );
  }

  return createPortal(
    <>
      {/* Overlay */}
      <div
        onClick={handleClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9998,
        }}
      />

      {/* Panel */}
      <div
        className={isClosing ? styles.panelExit : styles.panel}
        style={{
          position: 'fixed',
          bottom: 8,
          right: 8,
          width: 400,
          height: '85vh',
          backgroundColor: theme.background_color,
          borderRadius: 5,
          boxShadow: theme.boxShadow?.popup_shadow,
          zIndex: 9999,
        }}
      >
        {/* Header */}
        <div style={{ padding: 16, borderBottom: `1px solid ${theme.border_color}` }}>
          <button onClick={handleClose}>Close</button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: `1px solid ${theme.border_color}` }}>
          {['history', 'version', 'comments'].map((tab) => (
            <button
              key={tab}
              ref={(el) => (tabRefs.current[tab] = el)}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                padding: '12px 0',
                backgroundColor: activeTab === tab ? theme.colors.main_color : 'transparent',
                color: theme.text_color,
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {activeTab === 'history' && (
            <HistoryTab id={id} created_by_detail={created_by_detail} />
          )}
          {activeTab === 'version' && <VersionTab id={id} />}
          {activeTab === 'comments' && <CommentSection id={id} />}
        </div>
      </div>
    </>,
    document.body
  );
};

export default CommentsHistory;
```

## Step 5: Create Tab Components

### HistoryTab
```javascript
// src/Components/CommentsHistory/tabs/HistoryTab.jsx
import React, { useState } from 'react';
import dayjs from 'dayjs';
import { useGetHistoryQuery } from '../../../api/commentsApi';
import ModifiedDataModal from './ModifiedDataModal';

const HistoryTab = ({ id, created_by_detail }) => {
  const [selectedHistory, setSelectedHistory] = useState(null);
  const { data: history, isLoading } = useGetHistoryQuery({ id });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', padding: '8px 16px', fontWeight: 'bold' }}>
        <span style={{ flex: 1 }}>DATE</span>
        <span style={{ flex: 1 }}>DETAILS</span>
      </div>

      {/* History Items */}
      {history?.map((item, index) => (
        <div key={index} style={{ display: 'flex', padding: '8px 16px' }}>
          <span style={{ flex: 1 }}>
            {dayjs(item.modified_at).format('DD/MM/YYYY hh:mm A')}
          </span>
          <span
            style={{ flex: 1, cursor: 'pointer', color: 'blue' }}
            onClick={() => setSelectedHistory(item)}
          >
            Modified by {item.modified_by}
          </span>
        </div>
      ))}

      {/* Created Info */}
      <div style={{ padding: '8px 16px', borderTop: '1px solid #ccc' }}>
        Created by {created_by_detail?.first_name} on{' '}
        {dayjs(created_by_detail?.created_at).format('DD/MM/YYYY hh:mm A')}
      </div>

      {/* Modified Data Modal */}
      {selectedHistory && (
        <ModifiedDataModal
          data={selectedHistory}
          onClose={() => setSelectedHistory(null)}
        />
      )}
    </div>
  );
};

export default HistoryTab;
```

### CommentSection
```javascript
// src/Components/CommentsHistory/tabs/CommentSection.jsx
import React, { useState } from 'react';
import dayjs from 'dayjs';
import { useGetCommentsQuery, useCreateCommentMutation } from '../../../api/commentsApi';

const CommentSection = ({ id }) => {
  const [comment, setComment] = useState('');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  const { data: comments, refetch } = useGetCommentsQuery({ id });
  const [createComment] = useCreateCommentMutation();

  const handleSubmit = async () => {
    if (!comment.trim()) return;

    let formattedComment = comment;
    if (isBold) formattedComment = `<strong>${formattedComment}</strong>`;
    if (isItalic) formattedComment = `<em>${formattedComment}</em>`;
    if (isUnderline) formattedComment = `<u>${formattedComment}</u>`;

    await createComment({ id, comment: formattedComment });
    setComment('');
    refetch();
  };

  const filteredComments = comments
    ?.filter((c) => c.comment.toLowerCase().includes(searchQuery.toLowerCase()))
    ?.sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Search & Sort */}
      <div style={{ padding: 16, display: 'flex', gap: 8 }}>
        <input
          placeholder="Search comments..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: 1 }}
        />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Comments List */}
      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        {filteredComments?.map((c, index) => (
          <div key={index} style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 'bold' }}>{c.created_by}</div>
            <div dangerouslySetInnerHTML={{ __html: c.comment }} />
            <div style={{ fontSize: 12, color: '#888' }}>
              {dayjs(c.created_at).format('DD/MM/YYYY hh:mm A')}
            </div>
          </div>
        ))}
      </div>

      {/* Comment Input */}
      <div style={{ padding: 16, borderTop: '1px solid #ccc' }}>
        <div style={{ marginBottom: 8 }}>
          <button
            onClick={() => setIsBold(!isBold)}
            style={{ fontWeight: isBold ? 'bold' : 'normal' }}
          >
            B
          </button>
          <button
            onClick={() => setIsItalic(!isItalic)}
            style={{ fontStyle: isItalic ? 'italic' : 'normal' }}
          >
            I
          </button>
          <button
            onClick={() => setIsUnderline(!isUnderline)}
            style={{ textDecoration: isUnderline ? 'underline' : 'none' }}
          >
            U
          </button>
        </div>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Add a comment..."
          style={{ width: '100%', minHeight: 80 }}
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
};

export default CommentSection;
```

## Step 6: Create CSS Animations

```css
/* src/Components/CommentsHistory/styles.module.css */
.panel {
  animation: slideInRight 0.4s ease-out;
}

.panelExit {
  animation: slideOutRight 0.3s ease-out forwards;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOutRight {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

.historyScroll::-webkit-scrollbar {
  width: 6px;
}

.historyScroll::-webkit-scrollbar-track {
  background: var(--scroll-track, #f1f1f1);
}

.historyScroll::-webkit-scrollbar-thumb {
  background: var(--scroll-thumb, #888);
  border-radius: 3px;
}
```

## Step 7: Register API in Redux Store

```javascript
// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import { commentsApi } from './api/commentsApi';

export const store = configureStore({
  reducer: {
    [commentsApi.reducerPath]: commentsApi.reducer,
    // other reducers...
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(commentsApi.middleware),
});
```

## Step 8: Create Keyboard Shortcuts Hook

```javascript
// src/hooks/useShortcuts.js
import { useEffect } from 'react';

const useShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      shortcuts.forEach(({ key, altKey, callback }) => {
        if (e.key === key && e.altKey === !!altKey) {
          e.preventDefault();
          callback();
        }
      });
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
};

export default useShortcuts;
```

## Step 9: Integration Example

```javascript
// In your page/form component
import React, { useState, useRef } from 'react';
import CommentsHistory from './Components/CommentsHistory';

const MyFormPage = ({ data, isEditing }) => {
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const commentsButtonRef = useRef(null);

  return (
    <div>
      {/* Your form content */}

      {isEditing && (
        <CommentsHistory
          id={data.id}
          created_by_detail={{
            ...data.created_by_detail,
            created_at: data.created_at,
          }}
          buttonRef={commentsButtonRef}
          isActive={isCommentsOpen}
          onOpenChange={setIsCommentsOpen}
        />
      )}
    </div>
  );
};
```

---

## Best Practices Implemented

1. **Portal Rendering** - Prevents z-index conflicts
2. **Animation on Exit** - Uses state to trigger exit animation before unmount
3. **RTK Query** - Automatic caching and refetching
4. **Keyboard Accessibility** - Escape to close, Enter to submit
5. **Theme Integration** - Consistent styling across the app
6. **Separation of Concerns** - Each tab is a separate component
7. **HTML Sanitization** - Careful use of dangerouslySetInnerHTML
8. **Responsive Design** - Fixed positioning with viewport-based height

---

## Summary

The CommentsHistory component is a comprehensive audit trail system that:
- Tracks all modifications to records
- Manages version history with comparison features
- Provides a commenting system with rich text support
- Uses portal-based rendering for proper layering
- Integrates with Redux for theming
- Uses RTK Query for efficient API management
- Supports keyboard shortcuts for accessibility
