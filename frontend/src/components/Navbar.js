import React from 'react';
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("ff_user")) || null;

  const handleLogout = () => {
    localStorage.removeItem("ff_user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Left: Logo */}
      <div className="navbar-logo">
        🌿 <span>FreshFarm</span>
      </div>

      {/* Center: Nav links */}
      <div className="navbar-center">
        <ul>
          <li>
            <NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="nav-icon-emoji">🏠</span>
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="nav-icon-emoji">🛍️</span>
              <span>Shop</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/favorites" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="nav-icon-emoji">❤️</span>
              <span>Favorites</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="nav-icon-emoji">🛒</span>
              <span>Cart</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/orders" className={({ isActive }) => isActive ? "active" : ""}>
              <span className="nav-icon-emoji">📦</span>
              <span>Orders</span>
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Right: User info + logout */}
      <div className="navbar-right">
        {user ? (
          <div className="user-info">
            <span className="user-avatar">{user.name ? user.name.charAt(0).toUpperCase() : "U"}</span>
            <span className="user-name">Hi, {user.name?.split(" ")[0] || "User"}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <button className="login-nav-btn" onClick={() => navigate("/")}>Login</button>
        )}
      </div>
    </nav>
  );
};