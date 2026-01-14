import { Route, Routes } from 'react-router-dom';
import { DynamicListPage } from '../../../features/data-table';
import DevelopmentForm from '../../../pages/Development/module/DevelopmentForm';

function ModuleRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DynamicListPage />} />
      <Route path="create" element={<DevelopmentForm />} />
      <Route path=":id" element={<DevelopmentForm />} />
    </Routes>
  );
}

export default ModuleRoutes;
