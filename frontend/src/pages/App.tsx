import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './Landing'
import Login from './AuthLogin'
import Register from './AuthRegister'
import ForgotPassword from './AuthForgotPassword'
import StudentDashboard from './StudentDashboard'
import TeacherDashboard from './TeacherDashboard'
import ClassTeacherDashboard from './ClassTeacherDashboard'
import AdminDashboard from './AdminDashboard'
import ParentPortal from './ParentPortal'
import GlobalSettings from './GlobalSettings'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
      <Route path="/class-teacher-dashboard" element={<ClassTeacherDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/parent-portal" element={<ParentPortal />} />
      <Route path="/global-settings" element={<GlobalSettings />} />
      <Route path="*" element={<Landing />} />
    </Routes>
  )
}
