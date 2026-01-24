import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Logo & About */}
                <div className="footer-section">
                    <h2 className="footer-logo">Benevra</h2>
                    <p className="footer-about">
                        Benevra brings you premium beauty, skincare, and cosmetics products
                        for a radiant, confident you.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-section">
                    <h3 className="footer-section-title">Quick Links</h3>
                    <ul className="footer-list">
                        <li><Link to="/" className="footer-link">Home</Link></li>
                        <li><Link to="/about" className="footer-link">About Us</Link></li>
                        <li><Link to="/contact" className="footer-link">Contact</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="footer-section">
                    <h3 className="footer-section-title">Contact</h3>
                    <p className="footer-contact">Email: support@benevra.com</p>
                    <p className="footer-contact">Phone: +91 12345 67890</p>
                    <div className="footer-socials">
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social-link">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-social-link">
                            <i className="fab fa-facebook-f"></i>
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer-social-link">
                            <i className="fab fa-youtube"></i>
                        </a>
                    </div>
                </div>

            </div>

            {/* Bottom copyright */}
            <div className="footer-bottom">
                © 2026 Benevra. All rights reserved.
            </div>
        </footer>
    );
}
