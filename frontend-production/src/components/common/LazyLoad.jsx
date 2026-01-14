import { Suspense } from 'react';

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent" />
      <p className="text-gray-500 text-sm">Loading...</p>
    </div>
  </div>
);

const LazyLoad = ({ children, fallback }) => (
  <Suspense fallback={fallback || <LoadingFallback />}>
    {children}
  </Suspense>
);

export { LoadingFallback };
export default LazyLoad;
