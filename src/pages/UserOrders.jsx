import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const UserOrders = () => {
    const { token } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await axios.get("https://ecommerce-backend-oqca.onrender.com/api/order", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setOrders(res.data);
        } catch (err) {
            console.error(err.response?.data || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [token]);

    if (loading) return <h3 className="orders-loading">Loading your orders...</h3>;

    if (!orders.length)
        return <h3 className="orders-empty">You have no orders yet.</h3>;

    return (
        <div className="orders-container">
            <h2 className="orders-title">My Orders</h2>

            <div className="orders-grid">
                {orders.map((order) => (
                    <div key={order._id} className="order-card">
                        <div className="order-header">
                            <h4>Order #{order._id}</h4>
                            <span className="order-status">{order.deliveryStatus}</span>
                        </div>

                        <p><strong>Address:</strong> {order.address}</p>
                        <p><strong>Total:</strong> ₹{order.amount}</p>
                        <p><strong>Payment:</strong> {order.paymentStatus}</p>

                        <div className="order-items">
                            {order.items.map((item) => (
                                <div key={item.productId._id} className="order-item">
                                    <img
                                        src={
                                            item.productId.images?.[0]
                                                ? `https://ecommerce-backend-oqca.onrender.com/${item.productId.images[0]}`
                                                : "https://via.placeholder.com/60"
                                        }
                                        alt={item.productId.productName}
                                    />

                                    <div>
                                        <p className="item-name">{item.productId.productName}</p>
                                        <p className="item-qty">Qty: {item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserOrders;
