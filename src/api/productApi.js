import API from "./axios";

export const fetchProducts = (filters) => {
    return API.get("/products/getproducts", {
        params: filters,
    });
};
