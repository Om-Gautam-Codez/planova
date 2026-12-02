import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import { useAuth } from './contexts/AuthContext';

import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import HomePage from './pages/Home/HomePage';
import DayDetailPage from './pages/DayDetail/DayDetailPage';
import SchedulePage from './pages/Schedule/SchedulePage';
import SettingsPage from './pages/Settings/SettingsPage';
import MainLayout from './components/layout/MainLayout';

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontSize: '18px', color: '#6b7280' }}>
        Loading Planova...
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />

      <Route path="/" element={user ? <MainLayout /> : <Navigate to="/login" />}>
        <Route index element={<HomePage />} />
        <Route path="day/:date" element={<DayDetailPage />} />
        <Route path="schedule" element={<SchedulePage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <AppRoutes />
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;