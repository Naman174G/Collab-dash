import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import { Toaster } from 'react-hot-toast';
function App() {
  const { isLoggedIn } = useSelector((state) => state.auth);

  return (
    <Routes>
      {/* Agar login nahi hai, toh login page dikhao */}
      <Route path="/login" element={!isLoggedIn ? <LoginPage /> : <Navigate to="/" />} />
      
      {/* Agar login hai, toh dashboard dikhao, varna login pe bhej do */}
      <Route path="/" element={isLoggedIn ? <DashboardPage /> : <Navigate to="/login" />} />
      
      {/* Koi galat URL daale toh redirect */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;