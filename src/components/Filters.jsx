import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
// import "../styles/filters.css";

const Filters = () => {
    const { filters, setFilters } = useContext(ProductContext);

    const categories = [
        "All",
        "Skincare",
        "Haircare",
        "Makeup",
        "BodyCare",
        "Fragrance",
    ];

    return (
        <div className="filters">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() =>
                        setFilters({ ...filters, category: cat })
                    }
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default Filters;
