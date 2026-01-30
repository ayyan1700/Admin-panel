import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import axios from "axios";

export function ProtectedRoute({ children, adminOnly = false }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/auth/getUser`, { withCredentials: true });
        setUser(res.data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return <p>Loading...</p>;

  // Agar user login nahi hai, redirect to login
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  // Agar page sirf admin ke liye hai aur user admin nahi hai
 if (adminOnly && user.email !== "superadmin@bazaar.com") {
  return <Navigate to="/" replace />;
}


  return children;
}
