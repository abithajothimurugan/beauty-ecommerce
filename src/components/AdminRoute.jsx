// src/components/AdminRoute.jsx
import { Navigate } from "react-router-dom";

const AdminRoute = ({ user, children }) => {
    return user?.role === "admin" ? children : <Navigate to="/" />;
};

export default AdminRoute;
