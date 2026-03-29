import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { SiteProvider } from './context/SiteContext';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import HomePage from './pages/HomePage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import HeroEditor from './pages/admin/HeroEditor';
import ServicesEditor from './pages/admin/ServicesEditor';
import WorkEditor from './pages/admin/WorkEditor';
import StatsEditor from './pages/admin/StatsEditor';
import TestimonialsEditor from './pages/admin/TestimonialsEditor';
import TeamEditor from './pages/admin/TeamEditor';
import SettingsPage from './pages/admin/SettingsPage';

function ProtectedRoute({ children }) {
  const auth = sessionStorage.getItem('nexus-admin-auth');
  return auth ? children : <Navigate to="/admin/login" replace />;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public */}
        <Route path="/" element={<HomePage />} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="hero" element={<HeroEditor />} />
          <Route path="services" element={<ServicesEditor />} />
          <Route path="work" element={<WorkEditor />} />
          <Route path="stats" element={<StatsEditor />} />
          <Route path="testimonials" element={<TestimonialsEditor />} />
          <Route path="team" element={<TeamEditor />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteProvider>
        <CustomCursor />
        <ScrollProgress />
        <AppRoutes />
      </SiteProvider>
    </BrowserRouter>
  );
}
