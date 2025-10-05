import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// A Higher-Order Component that protects private routes
const PrivateRoute = ({ children }) => {
  const { token } = useAuth();

  // If no token in context or localStorage → redirect to /login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise, render the protected page
  return children;
};

export default PrivateRoute;
