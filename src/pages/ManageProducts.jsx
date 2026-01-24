import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";

const API = "https://ecommerce-backend-oqca.onrender.com/api/products";
const IMAGE_URL = "https://ecommerce-backend-oqca.onrender.com/"; // adjust if needed

export default function ManageProducts() {
    const [products, setProducts] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);
    const [form, setForm] = useState({
        productName: "",
        price: "",
        description: "",
        category: "",
        stock: "",
        images: []
    });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    /* ================= FETCH PRODUCTS ================= */
    const fetchProducts = async () => {
        try {
            const res = await fetch(`${API}/getproducts`);
            const result = await res.json();
            setProducts(result.data || []);
        } catch (err) {
            setError("Failed to fetch products.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    /* ================= FORM HANDLERS ================= */
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setForm({ ...form, images: files });

        // Preview
        const previews = files.map(file => URL.createObjectURL(file));
        setPreviewImages(previews);
    };

    const clearForm = () => {
        setForm({
            productName: "",
            price: "",
            description: "",
            category: "",
            stock: "",
            images: []
        });
        setPreviewImages([]);
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");
        if (!token) return alert("Login required");

        const formData = new FormData();
        Object.keys(form).forEach(key => {
            if (key !== "images") formData.append(key, form[key]);
        });
        form.images.forEach(img => formData.append("images", img));

        const url = editingId
            ? `${API}/admin/products/${editingId}`
            : `${API}/admin/products`;
        const method = editingId ? "PUT" : "POST";

        const res = await fetch(url, {
            method,
            headers: { Authorization: `Bearer ${token}` },
            body: formData
        });

        const result = await res.json();
        if (!res.ok) return alert(result.message);

        alert(editingId ? "Product updated" : "Product added");
        clearForm();
        fetchProducts();
    };

    const handleEdit = (product) => {
        setForm({
            productName: product.productName,
            price: product.price,
            description: product.description,
            category: product.category,
            stock: product.stock,
            images: []
        });
        setPreviewImages(product.images.map(img => IMAGE_URL + img));
        setEditingId(product._id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) return;

        const token = localStorage.getItem("token");
        const res = await fetch(`${API}/admin/products/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });

        if (res.ok) {
            alert("Product deleted");
            fetchProducts();
        }
    };

    return (
        <>

            <div className="form-container">
                <h2>{editingId ? "Update Product" : "Add Product"}</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        name="productName"
                        placeholder="Product Name"
                        value={form.productName}
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="price"
                        type="number"
                        placeholder="Price"
                        value={form.price}
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="category"
                        placeholder="Category"
                        value={form.category}
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="stock"
                        type="number"
                        placeholder="Stock"
                        value={form.stock}
                        onChange={handleChange}
                    />
                    <textarea
                        name="description"
                        placeholder="Description"
                        value={form.description}
                        onChange={handleChange}
                    />
                    <input type="file" multiple onChange={handleImageChange} />

                    {/* PREVIEW */}
                    <div className="preview-images">
                        {previewImages.map((img, i) => (
                            <img key={i} src={img} alt="" />
                        ))}
                    </div>

                    <div className="form-buttons">
                        <button type="submit">{editingId ? "Update" : "Add"}</button>
                        {editingId && <button type="button" onClick={clearForm}>Cancel</button>}
                    </div>
                </form>
            </div>

            <hr />

            {/* TABLE */}
            {loading && <p>Loading products...</p>}
            {error && <p className="error-msg">{error}</p>}
            {!loading && products.length === 0 && <p>No products found</p>}

            {!loading && products.length > 0 && (
                <div className="table-responsive">
                    <h2>All products</h2>
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <tr key={p._id}>
                                    <td>
                                        <img
                                            src={IMAGE_URL + p.images[0]}
                                            alt=""
                                            className="table-img"
                                        />
                                    </td>
                                    <td>{p.productName}</td>
                                    <td>{p.price}</td>
                                    <td>{p.category}</td>
                                    <td>{p.stock}</td>
                                    <td>
                                        <button onClick={() => handleEdit(p)} className="btn-edit">✏️</button>
                                        <button onClick={() => handleDelete(p._id)} className="btn-del">🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
}
