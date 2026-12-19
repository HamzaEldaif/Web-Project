import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

// Only shows its children to a logged-in user (the server still checks every request).
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <main className="page"><p role="status">Checking your session...</p></main>;
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}

export default ProtectedRoute;
