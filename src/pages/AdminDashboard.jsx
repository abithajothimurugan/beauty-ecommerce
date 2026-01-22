// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const API = "http://localhost:5000/api";

// const AdminDashboard = () => {
//     const [counts, setCounts] = useState({
//         users: 0,
//         products: 0,
//         orders: 0,
//     });

//     useEffect(() => {
//         const token = localStorage.getItem("token");
//         const config = { headers: { Authorization: `Bearer ${token}` } };

//         // USERS
//         axios.get(`${API}/auth/countUser`, config)
//             .then(res =>
//                 setCounts(prev => ({ ...prev, users: res.data.count }))
//             )
//             .catch(err => console.error("User count error:", err));

//         // PRODUCTS
//         axios.get(`${API}/products/countProduct`, config)
//             .then(res =>
//                 setCounts(prev => ({ ...prev, products: res.data.count }))
//             )
//             .catch(err => console.error("Product count error:", err));

//         // ORDERS
//         axios.get(`${API}/order/count`, config)

//             .then(res =>
//                 setCounts(prev => ({ ...prev, orders: res.data.count }))
//             )
//             .catch(err => console.error("Order count error:", err));
//     }, []);

//     return (
//         <>
//             <h2>Admin Dashboard</h2>
//             <div className="admin-cards">
//                 <Card title="Users" count={counts.users} />
//                 <Card title="Products" count={counts.products} />
//                 <Card title="Orders" count={counts.orders} />
//             </div>
//         </>
//     );
// };

// const Card = ({ title, count }) => (
//     <div className="admin-card">
//         <h3>{title}</h3>
//         <p>{count}</p>
//     </div>
// );

// export default AdminDashboard;





import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

const AdminDashboard = () => {
    const [counts, setCounts] = useState({
        users: 0,
        products: 0,
        orders: 0,
    });

    const [topSelling, setTopSelling] = useState([]);   // ⬅️ NEW

    useEffect(() => {
        const token = localStorage.getItem("token");
        const config = { headers: { Authorization: `Bearer ${token}` } };

        // USERS
        axios.get(`${API}/auth/countUser`, config)
            .then(res =>
                setCounts(prev => ({ ...prev, users: res.data.data || res.data.count }))
            )
            .catch(err => console.error("User count error:", err));

        // PRODUCTS
        axios.get(`${API}/products/countProduct`, config)
            .then(res =>
                setCounts(prev => ({ ...prev, products: res.data.data || res.data.count }))
            )
            .catch(err => console.error("Product count error:", err));

        // ORDERS
        axios.get(`${API}/order/count`, config)
            .then(res =>
                setCounts(prev => ({ ...prev, orders: res.data.data || res.data.count }))
            )
            .catch(err => console.error("Order count error:", err));

        // ⭐ TOP SELLING PRODUCTS
        axios.get(`${API}/order/top-selling`, config)
            .then(res => setTopSelling(res.data))
            .catch(err => console.error("Top selling error:", err));

    }, []);

    return (
        <>
            <h2>Admin Dashboard</h2>

            {/* Cards */}
            <div className="admin-cards">
                <Card title="Users" count={counts.users} /> 
                <Card title="Products" count={counts.products} />
                <Card title="Orders" count={counts.orders} />
            </div>

            {/* ⭐ TOP SELLING PRODUCT SECTION */}
            <TopSellingProducts data={topSelling} />
        </>
    );
};

const Card = ({ title, count }) => (
    <div className="admin-card">
        <h3>{title}</h3>
        <p>{count}</p>
    </div>
);

const TopSellingProducts = ({ data }) => (
    <div className="top-selling-box">
        <h3>Top Selling Products</h3>

        {data.length === 0 ? (
            <p>No sales data yet</p>
        ) : (
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Units Sold</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((p, i) => (
                        <tr key={i}>
                            <td>{p.productName}</td>
                            <td>{p.totalSold}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
    </div>
);

export default AdminDashboard;
