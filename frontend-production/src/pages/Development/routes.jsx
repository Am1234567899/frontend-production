
import { Navigate } from 'react-router-dom';
import Development from './Development';
import ServiceList from './service/ServiceList';
import ServicePage from './service/ServicePage';
import ModuleList from './module/ModuleList';
import DevelopmentForm from './module/DevelopmentForm';

export const developmentRoutes = [
  {
    path: 'development',
    element: <Development />,
    children: [
      {
        index: true,
        element: <Navigate to="/development/service" replace />,
      },
      {
        path: 'service',
        element: <ServiceList />,
      },
      {
        path: 'module',
        element: <ModuleList />,
      },
    ],
  },
  {
    path: 'development/service/create',
    element: <ServicePage />,
  },
  {
    path: 'development/service/:id',
    element: <ServicePage />,
  },
  {
    path: 'development/module/create',
    element: <DevelopmentForm />,
  },
  {
    path: 'development/module/:id',
    element: <DevelopmentForm />,
  },
];

export default developmentRoutes;
