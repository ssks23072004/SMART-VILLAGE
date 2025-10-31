





import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Common/Header.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import VillageDetailPage from './pages/VillageDetailPage.jsx';
import LoginPage from './components/Auth/LoginPage.jsx';
import AdminLayout from './components/AdminLayout/AdminLayout.jsx';

import './index.css';
import './assets/styles/Header.css';
import './assets/styles/Dashboard.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);

  // Check authentication status on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('isLoggedIn');
    const storedUserId = localStorage.getItem('userId');
    
    if (storedAuth === 'true' && storedUserId) {
      setIsLoggedIn(true);
      setUserId(storedUserId);
    }
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserId(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userId');
    window.location.href = '/'; // Force reload to home
  };

  return (
    <div className="app-container">
      {/* Header sirf public pages pe dikhega */}
      {!window.location.pathname.startsWith('/admin') && (
        <Header 
          isLoggedIn={isLoggedIn} 
          onLogout={handleLogout}
        />
      )}

      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<DashboardPage />} />
          <Route path="/village/:id" element={<VillageDetailPage />} />
          <Route path="/login" element={
            isLoggedIn ? <Navigate to="/admin" replace /> : <LoginPage />
          } />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute>
                <AdminLayout 
                  userId={userId || localStorage.getItem('userId')} 
                  handleLogout={handleLogout} 
                />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Route */}
          <Route path="*" element={
            <div style={{ padding: '50px', textAlign: 'center' }}>
              <h1>404: Page Not Found</h1>
              <a href="/" style={{ color: '#0c7cd5', textDecoration: 'none' }}>
                Go back to Home
              </a>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
}

export default App;