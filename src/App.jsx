import Login from './pages/Login'
import Teacher from './pages/Teacher'
import Admin from './pages/Admin'
import Student from './pages/Student'
import { Routes, Route } from 'react-router-dom'
import TeacherClasses from './pages/TeacherClasses'
import TeacherGrades from './pages/TeacherGrades'
import AdminDash from './Components/AdminDash'
import AdminStudents from './pages/AdminStudents'
import AdminCourses from './pages/AdminCourses'
import AdminClasses from './pages/AdminClasses'
import Parent from './pages/Parent'
import AdminTeacher from './pages/AdminTeacher'
import AdminParents from './pages/AdminParents'



export default function App() {
  return (
    <>

      <Routes>

        <Route path="/" element={<Login />} />



        <Route path="/teacher" element={<Teacher />}>
          <Route index element={<TeacherClasses />} />
          <Route path="classes" element={<TeacherClasses />} />
          <Route path="grades" element={<TeacherGrades />} />
        </Route>

        <Route path="/admin" element={<Admin />}>
          <Route index element={<AdminDash />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="teacher" element={<AdminTeacher />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="classes" element={<AdminClasses />} />
          <Route path="parents" element={<AdminParents />} />

        </Route>


        <Route path="/student" element={<Student />} />
        <Route path="/parent" element={<Parent />} />
      </Routes>



    </>
  )
}
