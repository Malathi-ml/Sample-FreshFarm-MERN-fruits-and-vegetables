import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/favorites.css";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const removeFromFavorites = (name) => {
    const updated = favorites.filter((item) => item.name !== name);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
    showToast(`🗑️ ${name} removed from Favorites`);
  };

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    showToast(`🛒 ${product.name} added to Cart!`);
  };

  const clearAll = () => {
    setFavorites([]);
    localStorage.setItem("favorites", JSON.stringify([]));
    showToast("🗑️ All favorites cleared");
  };

  return (
    <div className="fav-wrapper">

      {/* Toast */}
      {toast && <div className="fav-toast">{toast}</div>}

      {/* Header */}
      <div className="fav-header">
        <div className="fav-header-text">
          <h1>❤️ My Favourites</h1>
          <p>
            {favorites.length > 0
              ? `You have ${favorites.length} saved item${favorites.length > 1 ? "s" : ""}`
              : "Your favourite products will appear here"}
          </p>
        </div>
        {favorites.length > 0 && (
          <div className="fav-header-actions">
            <button className="btn-shop" onClick={() => navigate("/shop")}>
              🛍️ Continue Shopping
            </button>
            <button className="btn-clear" onClick={clearAll}>
              🗑️ Clear All
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {favorites.length === 0 ? (
        <div className="fav-empty">
          <div className="fav-empty-icon">💔</div>
          <h2>No favourites yet!</h2>
          <p>Browse our shop and tap ❤️ to save products you love.</p>
          <button onClick={() => navigate("/shop")}>
            🛍️ Go to Shop
          </button>
        </div>
      ) : (
        <div className="fav-grid">
          {favorites.map((product, index) => (
            <div key={index} className="fav-card">

              {/* Discount badge */}
              <div className="fav-discount">{product.discount}</div>

              {/* Type badge */}
              <div className={`fav-type ${product.type === "FRUIT" ? "fruit" : "veg"}`}>
                {product.type === "FRUIT" ? "🍎 Fruit" : "🥦 Veggie"}
              </div>

              {/* Remove button */}
              <button
                className="fav-remove-btn"
                onClick={() => removeFromFavorites(product.name)}
                title="Remove from Favourites"
              >
                ✕
              </button>

              {/* Image */}
              <div className="fav-img-wrap">
                <img src={product.image} alt={product.name} />
              </div>

              {/* Info */}
              <div className="fav-body">
                <h3>{product.name}</h3>
                <p className="fav-desc">{product.description}</p>
                <div className="fav-meta">
                  <span className="fav-weight">⚖️ {product.weight}</span>
                  <div className="fav-price">
                    <span className="price-now">₹{product.price}</span>
                    <span className="price-old">₹{product.original}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="fav-actions">
                <button
                  className="btn-remove"
                  onClick={() => removeFromFavorites(product.name)}
                >
                  ❌ Remove
                </button>
                <button
                  className="btn-cart"
                  onClick={() => addToCart(product)}
                >
                  🛒 Add to Cart
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Favorites;