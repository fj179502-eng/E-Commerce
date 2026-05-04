import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaAws, FaCartPlus, FaShoppingCart, FaUserCircle } from "react-icons/fa";
import "../style/style.css";
import "./shop.css";

const ShopHome = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/product");
                const data = await res.json();
                if (Array.isArray(data)) setProducts(data);
                else setProducts([]);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="container">
            <div className="shop-wrapper">
                <nav className="shop-nav">
                    <div className="shop-logo"><span className="icon1" style={{ fontSize: "3rem" }}><FaAws /> </span> Neo<span>Cart</span></div>
                    <ul className="shop-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="#">Products</Link></li>
                        <li><Link to="/login" className="admin-link"><FaUserCircle /> Admin</Link></li>
                    </ul>
                </nav>

                <header className="shop-hero">
                    <div className="hero-content">
                        <h1>Experience Premium Shopping</h1>
                        <p>Discover our exclusive products crafted with elegance and style.</p>
                        <button className="shop-now-btn" onClick={() => window.scrollTo(0, document.body.scrollHeight)}>Shop Now</button>
                    </div>
                </header>

                <main className="shop-products-section">
                    <h2 className="section-title">Latest Arrivals</h2>
                    {loading ? (
                        <p className="loading-txt">Loading products...</p>
                    ) : (
                        <div className="shop-grid">
                            {products.length > 0 ? products.map(p => (
                                <div className="shop-card" key={p.product_id}>
                                    <div className="card-img-wrap">
                                        <img src={`http://localhost:5000/uploads/${p.image}`} alt={p.name} />
                                    </div>
                                    <div className="card-info">
                                        <span className="card-cat">{p.category}</span>
                                        <h4>{p.name}</h4>
                                        <p className="card-price">${p.price}</p>
                                        <button className="add-cart-btn"><FaShoppingCart /> Add to Cart</button>
                                    </div>
                                </div>
                            )) : (
                                <p>No products found check back later.</p>
                            )}
                        </div>
                    )}
                </main>

                <footer className="shop-footer">
                    <p>&copy; © 2026 NeoCart. All Rights Reserved.| Designed by Faisal</p>
                </footer>
            </div>
        </div>
    );
};

export default ShopHome;
