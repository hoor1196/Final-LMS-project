// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import SignUp from "./Components/Form/Signup";
import Login from "./Components/Form/Login";
import Dashboard from "./Components/Dashboard";
import StudentsRegister from "./Components/Screens/Students/StudentsRegister";
import StudentsList from "./Components/Screens/Students/StudentsList";
import TeacherAdd from "./Components/Screens/Teachers/TeacherAdd";
import TeacherList from "./Components/Screens/Teachers/TeacherList";
import SubjectAdd from "./Components/Screens/Subjects/SubjectAdd";
import SubjectList from "./Components/Screens/Subjects/SubjectList";
import ClassAdd from "./Components/Screens/class/classRegistration";
import ClassList from "./Components/Screens/class/classList";
import SyllabusAdd from "./Components/Screens/Syllabus/SyllabusAdd";
import SyllabusList from "./Components/Screens/Syllabus/SyllabusList";
import ExamResult from "./Components/Screens/exams/examResult";
import ExamSchedule from "./Components/Screens/exams/examShedule";
import ProtectedRoute from "./Routes/ProtectedRoute";
feeSubmission
import feeStructure from "./Components/Screens/Fees/feeStructure";
import feeSubmission from "./Components/Screens/Fees/feeSubmission";
import feeVoucher from "./Components/Screens/Fees/feeVoucher";
feeVoucher

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<SignUp/>} />
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Students */}
        <Route path="/stud/add" element={<StudentsRegister />} />
        <Route path="/std/list" element={<StudentsList />} />

        {/* Teachers */}
        <Route path="/teacher/add" element={<TeacherAdd />} />
        <Route path="/teacher/list" element={<TeacherList />} />

        {/* Subjects */}
        <Route path="/sub/add" element={<SubjectAdd />} />
        <Route path="/sub/list" element={<SubjectList />} />

        {/* Classes */}
        <Route path="/class/add" element={<ClassAdd />} />
        <Route path="/class/list" element={<ClassList />} />

        {/* Syllabus */}
        <Route path="/syllabus/add" element={<SyllabusAdd />} />
        <Route path="/syllabus/list" element={<SyllabusList />} />
   {/* exam routes */}
         
          <Route path="/exam/resultlist" element={<ExamResult/>} />
          <Route path="/exam/schedule" element={<ExamSchedule />} />
        {/* Fees */}
        <Route path="/fee/stru" element={<feeStructure />} />
        <Route path="/fee/voucher" element={<feeVoucher />} />
        <Route path="/fee/submission" element={<feeSubmission />} />
      </Route>
    </Routes>
  );
};

export default App;