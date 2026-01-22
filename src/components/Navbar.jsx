import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ProductContext } from "../context/ProductContext";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { filters, updateFilters } = useContext(ProductContext); // use updateFilters
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            {/* Logo */}
            <Link to="/" className="logo">Benevra</Link>

            {/* Search bar */}
            <input
                type="text"
                placeholder="Search products..."
                value={filters.search}
                onChange={(e) => updateFilters({ search: e.target.value })}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        navigate("/"); // optional: navigate home to see filtered products
                    }
                }}
            />

            {/* Icons */}
            <div className="icons">
                <i className="fab fa-instagram"></i>
                <i className="fab fa-facebook"></i>

                {!user ? (
                    <Link to="/login">
                        <i className="fas fa-user" title="Login"></i>
                    </Link>
                ) : (
                    <>
                        {/* Show Cart only for normal users */}
                        {user.role !== "admin" && (
                            <>
                                <Link to="/cart">
                                    <i className="fas fa-shopping-cart" title="Cart"></i>
                                </Link>

                                <Link to="/my-orders" style={{ marginLeft: "10px" }}>
                                    <i className="fas fa-box" title="My Orders"></i>
                                </Link>
                            </>
                        )}

                        {/* Logout */}
                        <i
                            className="fas fa-sign-out-alt"
                            title="Logout"
                            style={{ cursor: "pointer", marginLeft: "10px" }}
                            onClick={() => {
                                logout();
                                navigate("/");
                            }}
                        ></i>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
