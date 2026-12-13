import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Protects private pages like Dashboard so only logged-in students can open them
function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
