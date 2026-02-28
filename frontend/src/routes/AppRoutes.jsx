import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import UserDashboard from "../pages/user/UserDashboard";
import MyComplaints from "../pages/user/MyComplaints";
import ComplaintForm from "../components/complaint/ComplaintForm";
import PublicNotices from "../pages/PublicNotices";
import ProtectedRoute from "../components/common/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/complaints"
        element={
          <ProtectedRoute>
            <MyComplaints />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/new"
        element={
          <ProtectedRoute>
            <ComplaintForm />
          </ProtectedRoute>
        }
      />

      <Route path="/notices" element={<PublicNotices />} />
    </Routes>
  );
}