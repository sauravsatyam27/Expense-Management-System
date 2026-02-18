import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await API.get("/transactions"); // protected backend route
        setIsAuth(true);
      } catch (err) {
        setIsAuth(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) return <p>Checking authentication...</p>;

  // 🚫 Not logged in
  if (!isAuth) return <Navigate to="/login" replace />;

  // ✅ Logged in
  return children;
};

export default ProtectedRoute;
