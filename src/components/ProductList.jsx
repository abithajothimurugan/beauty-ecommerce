import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

const ProductList = () => {
    const { products } = useContext(ProductContext);

    return (
        <div className="product-grid">
            {products.map((p) => (
                <div key={p._id} className="product-card">
                    <img
                        src={`https://ecommerce-backend-oqca.onrender.com/${p.images[0]}`}
                        alt={p.productName}
                    />
                    <h4>{p.productName}</h4>
                    <p>₹{p.price}</p>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
