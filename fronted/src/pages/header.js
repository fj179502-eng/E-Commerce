import React, { useState, useEffect, useContext } from "react";
import "./style/style.css";
import { useNavigate, Link } from "react-router-dom";
import { FaBars, FaUser, FaSearch } from "react-icons/fa";
import { AuthContext } from "../auth/AuthContext";
const Header = ({ setSidebarOpen }) => {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/login")
    }
    const toggleSidebar = () => {
        setSidebarOpen(prev => !prev);
    };
    return (
        <header>
            <div className="mobile-toggle" onClick={toggleSidebar}>
                <FaBars />
            </div>
            <nav>
                <ul className="navigation">

                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/dashboard">Dashboard</Link></li>
                    <li><Link to="#">Contact</Link></li>
                </ul>
            </nav>
            <div className="search">
                <input type="text" name="search" id="search1" placeholder="Search..." />
                <span className="icon"><FaSearch /></span>
            </div>

            <button className="logout-btn" onClick={handleLogout} title="Logout">Logout</button>
        </header>
    )
}
export default Header;