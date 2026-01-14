import { Route, Routes } from 'react-router-dom';
import { DynamicListPage } from '../../../features/data-table';
import TeacherForm from '../../../pages/Teachers/TeacherForm';

function TeachersRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DynamicListPage />} />
      <Route path="/create" element={<TeacherForm />} />
      <Route path="/edit/:id" element={<TeacherForm />} />

    </Routes>
  );
}

export default TeachersRoutes;

