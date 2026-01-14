import { Route, Routes } from 'react-router-dom';
import { DynamicListPage } from '../../../features/data-table';
import ServicePage from '../../../pages/Development/service/ServicePage';

function ServiceRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DynamicListPage />} />
      <Route path="create" element={<ServicePage />} />
      <Route path=":id" element={<ServicePage />} />
    </Routes>
  );
}

export default ServiceRoutes;
