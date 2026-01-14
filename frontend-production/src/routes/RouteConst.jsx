import { Fragment } from 'react';
import MainLayout from '../components/layout/MainLayout';

// Pages
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import ModulePage from '../pages/ModulePage';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Module Routes
import ServiceRoutes from './modules/Development/ServiceRoutes';
import ModuleRoutes from './modules/Development/ModuleRoutes';
import TeachersRoutes from './modules/Teachers/TeachersRoutes';
import ClassroomRoutes from './modules/Classroom/ClassroomRoutes';

// 404 Component
const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-screen">
    <div className="text-6xl mb-4">404</div>
    <h1 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h1>
    <p className="text-gray-600">The page you're looking for doesn't exist.</p>
  </div>
);

export const allRoutes = {
  unprotectedRoutes: [
    {
      path: '/',
      children: [
        { path: '/login', component: Login },
        { path: '/register', component: Register },
        { path: '/forgot-password', component: ForgotPassword },
      ],
    },
  ],
  protectedRoutes: [
    {
      path: '/',
      children: [
        // Core pages
        { layout: MainLayout, path: '/', component: Dashboard },
        { layout: MainLayout, path: '/profile', component: Profile },
        { layout: MainLayout, path: '/settings', component: Settings },

        // Service module
        {
          layout: MainLayout,
          path: '/service/*',
          component: ServiceRoutes,
          moduleSlug: 'service',
        },

        // Module module
        {
          layout: MainLayout,
          path: '/module/*',
          component: ModuleRoutes,
          moduleSlug: 'module',
        },

        // Teachers module
        {
          layout: MainLayout,
          path: '/teacher/*',
          component: TeachersRoutes,
          moduleSlug: 'teachers',
        },

        // Classroom module
        {
          layout: MainLayout,
          path: '/classroom/*',
          component: ClassroomRoutes,
          moduleSlug: 'classroom',
        },

        // Dynamic module route (catch-all for API-driven modules)
        {
          layout: MainLayout,
          path: '/:module_slug/*',
          component: ModulePage,
        },
      ],
    },
  ],
  notFoundRoutes: [
    {
      path: '/',
      children: [
        { path: '/*', component: NotFound },
      ],
    },
  ],
};
