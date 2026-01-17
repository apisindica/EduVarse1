import React from 'react';
import { HashRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/Store';
import { Navbar, Sidebar } from './components/Common';

import Home from './pages/Home';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import StudentDashboard from './pages/StudentDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CourseCreator from './pages/CourseCreator';
import CoursePlayer from './pages/CoursePlayer';
import CertificateView from './pages/CertificateView';
import LiveClass from './pages/LiveClass';
import { UserRole } from './types';

// Layouts
const MainLayout = () => (
  <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
    <Navbar />
    <div className="flex flex-1 relative">
      <Sidebar />
      <main className="flex-1 lg:ml-64 min-h-[calc(100vh-64px)]">
         <Outlet />
      </main>
    </div>
  </div>
);

const FullscreenLayout = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
    <Outlet />
  </div>
);

const ProtectedRoute = ({ allowedRoles }: { allowedRoles: UserRole[] }) => {
  const { user, isAuthenticated } = useApp();
  if (!isAuthenticated || !user) return <Navigate to="/auth" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
};

const App = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-200"><Navbar /><Outlet /></div>}>
             <Route path="/" element={<Home />} />
             <Route path="/cart" element={<Cart />} />
             <Route path="/certificate/:id" element={<CertificateView />} />
          </Route>
          
          <Route path="/auth" element={<Auth />} />

          {/* Student Routes */}
          <Route element={<MainLayout />}>
             <Route element={<ProtectedRoute allowedRoles={[UserRole.STUDENT]} />}>
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/courses" element={<StudentDashboard />} />
                <Route path="/student/ai-plan" element={<StudentDashboard />} />
                <Route path="/student/live" element={<StudentDashboard />} />
                <Route path="/student/certificates" element={<StudentDashboard />} />
                <Route path="/student/wallet" element={<StudentDashboard />} />
             </Route>
             
             <Route element={<ProtectedRoute allowedRoles={[UserRole.INSTRUCTOR]} />}>
                <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
                <Route path="/instructor/create" element={<CourseCreator />} />
                <Route path="/instructor/courses" element={<InstructorDashboard />} />
                <Route path="/instructor/live" element={<InstructorDashboard />} />
                <Route path="/instructor/students" element={<InstructorDashboard />} />
                <Route path="/instructor/analytics" element={<InstructorDashboard />} />
                <Route path="/instructor/earnings" element={<InstructorDashboard />} />
             </Route>
             
             <Route element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]} />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminDashboard />} />
                <Route path="/admin/courses" element={<AdminDashboard />} />
                <Route path="/admin/moderation" element={<AdminDashboard />} />
                <Route path="/admin/reports" element={<AdminDashboard />} />
                <Route path="/admin/settings" element={<AdminDashboard />} />
             </Route>
          </Route>

          {/* Player & Live Routes (Fullscreen) */}
           <Route element={<FullscreenLayout />}>
              <Route path="/course/:id" element={<CoursePlayer />} />
              <Route path="/live/:id" element={<LiveClass />} />
           </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;