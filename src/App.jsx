import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from './components/admin/AdminLayout';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import LoginPage from './pages/auth/LoginPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import SignupPage from './pages/auth/SignupPage';
import { adminRoutes } from './routes/admin.route';
import ClientRoutes from './routes/Client.route';

// const ProtectedRoute = ({ children }) => {
//   const { isAuthenticated } = useAuth();
//   return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
// };

const App = () => {
  return (
    <Routes>
      {ClientRoutes?.map((r, idx) => {
        return <Route key={idx} path={r.path} element={r.element} />;
      })}

      {/* Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Admin Routes */}
      <Route
        path="/admin/login"
        element={
          <div className="flex items-center justify-center min-h-screen bg-[#0a0503] text-white">
            Login Page Placeholder
          </div>
        }
      />

      <Route path="/admin/*" element={<AdminLayout />}>
        {adminRoutes.map((route, index) =>
          route.index ? (
            <Route key={index} index element={route.element} />
          ) : (
            <Route key={index} path={route.path} element={route.element} />
          )
        )}
      </Route>

      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
};

export default App;
