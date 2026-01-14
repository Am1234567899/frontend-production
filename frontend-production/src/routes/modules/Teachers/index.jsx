import { Route, Routes } from 'react-router-dom';
import Teachers from '../../../pages/Teachers';
import TeacherForm from '../../../pages/Teachers/TeacherForm';

function TeachersRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Teachers />} />
      <Route path="/create" element={<TeacherForm />} />
      <Route path="/edit/:id" element={<TeacherForm />} />
    </Routes>
  );
}

export default TeachersRoutes;
