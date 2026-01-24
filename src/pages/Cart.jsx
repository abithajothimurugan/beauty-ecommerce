import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Cart = () => {
    const { token } = useContext(AuthContext);

    const [cart, setCart] = useState({ items: [] });
    const [loading, setLoading] = useState(true);
    const [totalAmount, setTotalAmount] = useState(0);
    const [address, setAddress] = useState("");

    // Fetch cart items
    const fetchCart = async () => {
        if (!token) return;

        try {
            const res = await axios.get("https://ecommerce-backend-oqca.onrender.com/api/cart", {
                headers: { Authorization: `Bearer ${token}` },
            });

            const items = res.data?.items || [];
            setCart({ items });

            const total = items.reduce(
                (sum, item) => sum + (item.productId?.price || 0) * (item.quantity || 0),
                0
            );
            setTotalAmount(total);
        } catch (err) {
            console.error("Cart fetch error:", err.response?.data || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [token]);

    // Remove item from cart
    const handleRemove = async (itemId) => {
        if (!token) return;

        try {
            await axios.delete(`https://ecommerce-backend-oqca.onrender.com/api/cart/${itemId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            alert("Item removed from cart");
            fetchCart(); // Refresh cart
        } catch (err) {
            console.error("Remove cart item error:", err.response?.data || err.message);
            alert(err.response?.data?.message || "Failed to remove item");
        }
    };

    // Handle Buy Now (Razorpay)
    const handleBuyNow = async () => {
        if (!address.trim()) {
            alert("Please enter a shipping address");
            return;
        }

        try {
            const res = await axios.post(
                "https://ecommerce-backend-oqca.onrender.com/api/order/create",
                { address },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const { razorpayOrder } = res.data;

            const options = {
                key: "rzp_test_K9MBEFMUL4TLy6",
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                name: "Your Store",
                description: "Order Payment",
                order_id: razorpayOrder.id,

                handler: async function (response) {
                    try {
                        await axios.post(
                            "https://ecommerce-backend-oqca.onrender.com/api/order/verify",
                            {
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            },
                            { headers: { Authorization: `Bearer ${token}` } }
                        );

                        alert("Payment Successful");
                        setAddress("");
                        fetchCart();
                    } catch (err) {
                        alert("Payment verification failed");
                    }
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            alert(
                "Order creation failed: " +
                (err.response?.data?.message || err.message)
            );
        }
    };

    if (loading) return <h3>Loading cart...</h3>;

    return (
        <div className="cart">
            <h2>Your Cart</h2>

            {cart.items.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                <>
                    <div className="cart-list">
                        {cart.items.map((item) => {
                            const product = item.productId;
                            if (!product) return null;

                            return (
                                <div key={item._id} className="cart-item-card">
                                    <img
                                        src={
                                            product.images?.[0]
                                                ? `https://ecommerce-backend-oqca.onrender.com/${product.images[0]}`
                                                : "https://via.placeholder.com/100"
                                        }
                                        alt={product.productName}
                                    />

                                    <div className="cart-item-details">
                                        <h3>{product.productName}</h3>
                                        <p>Price: ₹{product.price}</p>
                                        <p>Quantity: {item.quantity}</p>

                                        <button
                                            className="remove-btn"
                                            onClick={() => handleRemove(item._id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="address-box">
                        <label>Shipping Address:</label>
                        <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            rows={3}
                            placeholder="Enter your full shipping address"
                        />
                    </div>

                    <h3 className="total-amount">Total: ₹{totalAmount}</h3>

                    <button className="buy-btn" onClick={handleBuyNow}>
                        Buy Now
                    </button>
                </>
            )}
        </div>
    );
};

export default Cart;
