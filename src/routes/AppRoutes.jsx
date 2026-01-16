import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import LandingPage from "../pages/LandingPage";
import Checkout from "../pages/Checkout";
import OrderHistory from "../pages/OrderHistory";
import OrderDetail from "../pages/OrderDetail";
import { useAuth } from "../context/AuthContext";

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Landing Page - Public */}
      <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
      
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          user ? <Dashboard /> : <Navigate to="/" />
        }
      />
      <Route
        path="/checkout"
        element={
          user ? <Checkout /> : <Navigate to="/login" />
        }
      />
      <Route
        path="/orders"
        element={
          user ? <OrderHistory /> : <Navigate to="/login" />
        }
      />
      <Route
        path="/orders/:id"
        element={
          user ? <OrderDetail /> : <Navigate to="/login" />
        }
      />
    </Routes>
  );
}

export default AppRoutes;
