// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post("https://ecommerce-backend-oqca.onrender.com/api/auth/register", {
                name, email, password,
            });

            setMessage(data.message);
            if (data.message.includes("OTP")) setStep(2);
        } catch (err) {
            setMessage(err.response?.data?.message || err.message);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post("https://ecommerce-backend-oqca.onrender.com/api/auth/verify-otp", {
                email, otp,
            });
            setMessage(data.message);
            if (data.message.includes("successfully")) navigate("/login");
        } catch (err) {
            setMessage(err.response?.data?.message || err.message);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h2>{step === 1 ? "Create Account" : "Verify OTP"}</h2>

                {message && <p className="error-text">{message}</p>}

                {step === 1 ? (
                    <form onSubmit={handleRegister} className="auth-form">
                        <input
                            type="text"
                            placeholder="Full name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            type="email"
                            placeholder="Email address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button type="submit" className="auth-btn">Register</button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOtp} className="auth-form">
                        <input
                            type="text"
                            placeholder="Enter OTP"
                            required
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                        />

                        <button type="submit" className="auth-btn">Verify OTP</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Register;
