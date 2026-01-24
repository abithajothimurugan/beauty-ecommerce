import { useEffect, useState } from "react";

export default function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) throw new Error("No token found. Please login as admin.");

            const res = await fetch("https://ecommerce-backend-oqca.onrender.com/api/auth/allUser", {
                method: "GET",
                headers: { Authorization: `Bearer ${token}` },
            });

            const result = await res.json();
            if (!res.ok) throw new Error(result.message || "Failed to fetch users");

            const userList = result.filter(u => u.role === "user");
            setUsers(userList);

        } catch (err) {
            console.error("Error fetching users:", err);
            setError(err.message || "Failed to load users");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <h2>Manage Users</h2>

            {loading && <p>Loading users...</p>}
            {error && <p className="error-msg">{error}</p>}

            {!loading && users.length > 0 && (
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u._id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {!loading && users.length === 0 && !error && <p>No users found</p>}
        </>
    );
}
