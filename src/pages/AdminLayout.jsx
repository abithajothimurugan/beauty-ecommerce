import React from "react";
import { Link, useNavigate, Outlet } from "react-router-dom";

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="admin-container">
            <input type="checkbox" id="menu-toggle" className="menu-toggle" />

            {/* SIDEBAR */}
            <aside className="adminSidebar">
                <h1>Admin Panel</h1>

                <nav>
                    <Link to="/admin">
                        <i className="fas fa-tachometer-alt"></i> Dashboard
                    </Link>

                    <Link to="/admin/users">
                        <i className="fas fa-users"></i> Manage Users
                    </Link>

                    <Link to="/admin/products">
                        <i className="fas fa-box-open"></i> Manage Products
                    </Link>

                    <Link to="/admin/orders">
                        <i className="fas fa-shopping-cart"></i> Manage Orders
                    </Link>

                    <a href="#!" className="logout-link" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </a>
                </nav>
            </aside>


            {/* MAIN */}
            <div className="adminMain">
                <div className="admin-header">
                    <label htmlFor="menu-toggle" className="hamburger">☰</label>
                    <span>Benevra</span>
                </div>

                {/* 👇 ADMIN PAGE CONTENT HERE */}
                <div className="adminMainContent">
                    <Outlet />
                </div>
                <footer style={{ textAlign: "center", padding: "10px 20px", marginTop: "20px", color: "#888" }}>
                    © 2026 Benevra. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default AdminLayout;
