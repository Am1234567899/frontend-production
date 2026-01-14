import { Fragment } from 'react';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import ErrorBoundary from '../components/common/ErrorBoundary';
import { allRoutes } from './RouteConst.jsx';
import ToasterWrapper from '../components/common/Toaster/ToasterWrapper';

const routeTypes = {
  unprotected: { guard: Fragment, keyPrefix: 'up' },
  protected: { guard: ProtectedRoute, keyPrefix: 'pr' },
  notFound: { guard: Fragment, keyPrefix: 'nf' },
};

// Fallback component when component is missing
const FallbackComponent = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh]">
    <div className="text-4xl mb-4">⚠️</div>
    <h1 className="text-xl font-bold text-gray-800">Component Not Found</h1>
    <p className="text-gray-600">The requested component could not be loaded.</p>
  </div>
);

// Safe route element creation with individual ErrorBoundary
const createRouteElement = (route, Guard, Layout) => {
  const Component = route?.component || FallbackComponent;

  return (
    <ErrorBoundary>
      <Guard>
        <Layout>
          <Component />
        </Layout>
      </Guard>
    </ErrorBoundary>
  );
};

// Safe route rendering with null checks
const renderRoutes = (routes, type) => {
  // Safety check for routes array
  if (!routes || !Array.isArray(routes)) return null;

  // Safety check for route type config
  const config = routeTypes[type];
  if (!config) return null;

  const Guard = config.guard;
  const keyPrefix = config.keyPrefix;

  return routes.flatMap((route, routeIdx) => {
    // Safety check for route object
    if (!route) return [];

    const children = route.children || [];

    return children.map((child, idx) => {
      // Safety check for child route
      if (!child?.path) return null;

      const Layout = child.layout || Fragment;

      return (
        <Route
          key={`${keyPrefix}-${routeIdx}-${idx}`}
          path={child.path}
          element={createRouteElement(child, Guard, Layout)}
        />
      );
    }).filter(Boolean);
  });
};

function RenderRoute() {
  return (
    <>
      <ToasterWrapper />
      <ErrorBoundary>
        <Routes>
          {renderRoutes(allRoutes?.unprotectedRoutes, 'unprotected')}
          {renderRoutes(allRoutes?.protectedRoutes, 'protected')}
          {renderRoutes(allRoutes?.notFoundRoutes, 'notFound')}
        </Routes>
      </ErrorBoundary>
    </>
  );
}

export default RenderRoute;
