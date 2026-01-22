import { createContext, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
    const [filters, setFilters] = useState({
        search: "",
        category: "All",
        minPrice: "",
        maxPrice: "",
    });

    const updateFilters = (newFilters) => {
        setFilters((prev) => ({ ...prev, ...newFilters }));
    };

    return (
        <ProductContext.Provider value={{ filters, updateFilters }}>
            {children}
        </ProductContext.Provider>
    );
};
