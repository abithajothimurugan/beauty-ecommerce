import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const ManageOrder = () => {
    const { token } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const deliveryOptions = ["Processing", "Shipped", "Delivered", "Cancelled"];

    const fetchOrders = async () => {
        try {
            const res = await axios.get("https://ecommerce-backend-oqca.onrender.com/api/order/all", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setOrders(res.data);
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert("Fetch orders failed. Check admin login.");
        } finally {
            setLoading(false);
        }
    };

    const updateDeliveryStatus = async (orderId, status) => {
        try {
            await axios.put(
                `https://ecommerce-backend-oqca.onrender.com/api/order/${orderId}/delivery`,
                { deliveryStatus: status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert("Delivery status updated!");
            fetchOrders(); // refresh orders
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert("Failed to update delivery status");
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [token]);

    if (loading) return <h3>Loading orders...</h3>;

    return (
        <div style={{ padding: "20px" }}>
            <h2>Manage Orders (Admin)</h2>
            {orders.length === 0 && <p>No orders found</p>}

            {orders.map((order) => (
                <div key={order._id} style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "15px" }}>
                    <h4>Order ID: {order._id}</h4>
                    <p>User: {order.userId.name} ({order.userId.email})</p>
                    <p>Address: {order.address}</p>
                    <p>Total: ₹{order.amount}</p>
                    <p>Payment Status: {order.paymentStatus}</p>

                    <label>
                        Delivery Status:{" "}
                        <select
                            value={order.deliveryStatus}
                            onChange={(e) => updateDeliveryStatus(order._id, e.target.value)}
                        >
                            {deliveryOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </label>

                    <div style={{ marginTop: "10px" }}>
                        <strong>Items:</strong>
                        {order.items.map((item) => (
                            <div key={item.productId._id} style={{ display: "flex", margin: "5px 0" }}>
                                <img
                                    src={
                                        item.productId.images?.[0]
                                            ? `https://ecommerce-backend-oqca.onrender.com/${item.productId.images[0]}`
                                            : "https://via.placeholder.com/50"
                                    }
                                    alt={item.productId.productName}
                                    style={{ width: "50px", marginRight: "10px" }}
                                />
                                <span>
                                    {item.productId.productName} x {item.quantity}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ManageOrder;
