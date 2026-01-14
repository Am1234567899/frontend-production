import { Route, Routes } from 'react-router-dom';
import { DynamicListPage } from '../../../features/data-table';
import ClassroomForm from '../../../pages/Classrooms/ClassroomForm';

function ClassroomRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DynamicListPage />} />
      <Route path="/create" element={<ClassroomForm />} />
      <Route path="/:id" element={<ClassroomForm />} />
    </Routes>
  );
}

export default ClassroomRoutes;
