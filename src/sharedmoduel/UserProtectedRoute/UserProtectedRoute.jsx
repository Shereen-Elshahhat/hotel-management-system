import { Navigate } from "react-router-dom";
import { useAuth } from "../../Store/Context/AuthContext";

function UserProtectedRoute({ children }) {
  const { loginData } = useAuth();

  // if (!loginData) return <Navigate to="/auth/login" replace />;

  if (loginData?.role?.toLowerCase() === "admin")
    return <Navigate to="/dashboard" replace />;

  return children;
}
export default UserProtectedRoute;
