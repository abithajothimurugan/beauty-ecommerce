import { Routes, Route, useLocation } from "react-router-dom";
import './App.css'
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // ✅ import footer

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import UserOrders from "./pages/UserOrders";

import AdminLayout from "./pages/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageProducts from "./pages/ManageProducts";
import ManageOrder from "./pages/ManageOrder";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";

import AuthProvider from "./context/AuthContext";
import { ProductProvider } from "./context/ProductContext";

function App() {
  const location = useLocation();

  // Hide Navbar & Footer for admin pages
  const showNavbar = !location.pathname.startsWith("/admin");
  const showFooter = !location.pathname.startsWith("/admin");

  return (
    <AuthProvider>
      <ProductProvider>
        {showNavbar && <Navbar />}

        <Routes>
          {/* USER ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/my-orders" element={<UserOrders />} />


            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />


          {/* ADMIN ROUTES */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="orders" element={<ManageOrder />} />
          </Route>
        </Routes>

        {showFooter && <Footer />} {/* ✅ render footer */}
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
