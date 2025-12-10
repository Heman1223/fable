import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SidebarProvider, useSidebar } from './context/SidebarContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import AddFable from './pages/AddFable';
import Fables from './pages/Fables';
import Profile from './pages/Profile';
import Recommendations from './pages/Recommendations';
import Badges from './pages/Badges';

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        color: '#64748b',
        background: '#0A0A0F',
      }}>
        Loading...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" />;
};

// Layout with Sidebar
const Layout = ({ children }) => {
  const { isExpanded } = useSidebar();
  const marginLeft = isExpanded ? '240px' : '72px';

  return (
    <>
      <Sidebar />
      <main className="main-content" style={{
        marginLeft: marginLeft,
        minHeight: '100vh',
        transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {children}
      </main>
      <style>{`
        @media (max-width: 768px) {
          .main-content {
            margin-left: 0 !important;
            padding-bottom: 80px;
          }
        }
      `}</style>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <SidebarProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/onboarding" element={<Onboarding />} />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Layout><Dashboard /></Layout>
              </ProtectedRoute>
            } />

            <Route path="/add-fable" element={
              <ProtectedRoute>
                <Layout><AddFable /></Layout>
              </ProtectedRoute>
            } />

            <Route path="/fables" element={
              <ProtectedRoute>
                <Layout><Fables /></Layout>
              </ProtectedRoute>
            } />

            <Route path="/profile" element={
              <ProtectedRoute>
                <Layout><Profile /></Layout>
              </ProtectedRoute>
            } />

            <Route path="/recommendations" element={
              <ProtectedRoute>
                <Layout><Recommendations /></Layout>
              </ProtectedRoute>
            } />

            <Route path="/badges" element={
              <ProtectedRoute>
                <Layout><Badges /></Layout>
              </ProtectedRoute>
            } />

            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </BrowserRouter>
      </SidebarProvider>
    </AuthProvider>
  );
}

export default App;