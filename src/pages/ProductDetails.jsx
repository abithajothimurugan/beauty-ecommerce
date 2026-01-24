import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const ProductDetails = () => {
    const { id } = useParams();
    const { user, token } = useContext(AuthContext);

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

    const fetchProduct = async () => {
        try {
            const res = await axios.get(`https://ecommerce-backend-oqca.onrender.com/api/products/${id}`);
            setProduct(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        if (!user) return alert("Please login first");

        try {
            const res = await axios.post(
                "https://ecommerce-backend-oqca.onrender.com/api/cart",
                { productId: product._id, quantity },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert("Added to cart!");
            console.log("Cart response:", res.data);
        } catch (err) {
            console.error("Add to cart error:", err.response?.data || err.message);
            alert(err.response?.data?.message || "Failed to add to cart");
        }
    };

    if (loading) return <p>Loading...</p>;
    if (!product) return <p>Product not found</p>;

    return (
        <div className="product-details">
            <div className="product-images">
                {product.images.map((img, idx) => (
                    <img
                        key={idx}
                        src={`https://ecommerce-backend-oqca.onrender.com/${img}`}
                        alt={`${product.productName}-${idx}`}
                    />
                ))}
            </div>

            <div className="product-info">
                <h2>{product.productName}</h2>
                <p className="price">₹{product.price}</p>
                <p>{product.description}</p>

                <div className="quantity">
                    <label>Quantity:</label>
                    <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                    />
                </div>

                <button onClick={handleAddToCart}>Add to Cart</button>
            </div>
        </div>

    );
};

export default ProductDetails;
