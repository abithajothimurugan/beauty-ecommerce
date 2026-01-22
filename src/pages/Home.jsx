import hero from '../assets/hero1.webp'
import hero2 from '../assets/hero2.avif'
import hero3 from '../assets/hero3.webp'
import hero4 from '../assets/hero4.webp'
import hero5 from '../assets/hero5.avif'

import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ProductContext } from "../context/ProductContext";
import { Link } from "react-router-dom";

const heroImages = [
    {
        image: hero3
    },
    {
        image: hero4
    },
    {
        image: hero
    }, {
        image: hero2
    }, {
        image: hero5
    },
];

const Home = () => {
    const { filters, updateFilters } = useContext(ProductContext);
    const [products, setProducts] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);

    /* AUTO SLIDER */
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    /* FETCH PRODUCTS */
    const fetchProducts = async () => {
        try {
            let query = "";
            if (filters.search) query += `&search=${filters.search}`;
            if (filters.category && filters.category !== "All")
                query += `&category=${filters.category}`;
            if (filters.minPrice) query += `&minPrice=${filters.minPrice}`;
            if (filters.maxPrice) query += `&maxPrice=${filters.maxPrice}`;

            const res = await axios.get(
                `http://localhost:5000/api/products/getproducts?${query}`
            );
            setProducts(res.data.data || []);
        } catch (err) {
            console.error(err);
            setProducts([]);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [filters]);

    return (
        <div className="home">
            {/* ================= HERO SLIDER ================= */}
            <div className="hero-slider">
                {heroImages.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentSlide ? "active" : ""
                            }`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className="hero-overlay">
                            <h1>{slide.title}</h1>
                            <p>{slide.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ================= CATEGORIES ================= */}
            <div className="categories">
                {["All", "Skincare", "Haircare", "Makeup", "Fragrance"].map(
                    (cat) => (
                        <button key={cat} onClick={() => updateFilters({ category: cat })}>
                            {cat}
                        </button>
                    )
                )}
            </div>

            {/* ================= PRODUCTS ================= */}
            <div className="products">
                {products.length > 0 ? (
                    products.map((p) => (
                        <div key={p._id} className="product-card">
                            <i className="fa-regular fa-heart wishlist-icon"></i>
                            <i className="fa-solid fa-share share-icon"></i>
                            <Link to={`/product/${p._id}`}>
                                <img
                                    src={`http://localhost:5000/${p.images?.[0] || ""}`}
                                    alt={p.productName}
                                />
                                <h3>{p.productName}</h3>
                                <p>₹{p.price}</p>
                            </Link>
                        </div>
                    ))
                ) : (
                    <p>No products found</p>
                )}
            </div>

        </div>
    );
};

export default Home;

