// Main Component
export { default as CommentsHistory } from './components/CommentsHistory';

// Tab Components
export { default as HistoryTab } from './components/HistoryTab';
export { default as VersionTab } from './components/VersionTab';
export { default as CommentSection } from './components/CommentSection';

// Supporting Components
export { default as VersionCard } from './components/VersionCard';
export { default as ModifiedDataModal } from './components/ModifiedDataModal';

// API
export { commentHistoryApi } from './api/commentHistoryApi';
export {
  useGetCommentsQuery,
  useCreateCommentMutation,
  useGetHistoryQuery,
  useGetVersionQuery,
} from './api/commentHistoryApi';
