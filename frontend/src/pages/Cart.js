import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const updateQty = (name, delta) => {
    const updated = cart
      .map((item) =>
        item.name === name ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    if (delta < 0) showToast(`🗑️ Item quantity updated`);
  };

  const removeItem = (name) => {
    const updated = cart.filter((item) => item.name !== name);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    showToast(`🗑️ ${name} removed from Cart`);
  };

  const clearCart = () => {
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));
    showToast("🗑️ Cart cleared");
  };

  const getSubtotal  = () => cart.reduce((t, i) => t + i.price * i.quantity, 0);
  const getDiscount  = () => Math.round(getSubtotal() * 0.05);
  const getDelivery  = () => (getSubtotal() >= 500 ? 0 : 40);
  const getTotal     = () => getSubtotal() - getDiscount() + getDelivery();
  const getTotalItems= () => cart.reduce((t, i) => t + i.quantity, 0);

  return (
    <div className="cart-wrapper">

      {/* Toast */}
      {toast && <div className="cart-toast">{toast}</div>}

      {/* Header */}
      <div className="cart-header">
        <div className="cart-header-text">
          <h1>🛒 My Cart</h1>
          <p>
            {cart.length > 0
              ? `${getTotalItems()} item${getTotalItems() > 1 ? "s" : ""} in your cart`
              : "Your cart is empty"}
          </p>
        </div>
        {cart.length > 0 && (
          <div className="cart-header-actions">
            <button className="btn-add-more" onClick={() => navigate("/shop")}>
              🛍️ Add More
            </button>
            <button className="btn-clear-cart" onClick={clearCart}>
              🗑️ Clear Cart
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {cart.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty!</h2>
          <p>Looks like you haven't added anything yet. Let's fix that!</p>
          <button onClick={() => navigate("/shop")}>🛍️ Go to Shop</button>
        </div>
      ) : (
        <div className="cart-layout">

          {/* Left: Cart Items */}
          <div className="cart-items-section">

            {/* Free delivery banner */}
            {getDelivery() > 0 && (
              <div className="delivery-banner">
                🚚 Add <strong>₹{500 - getSubtotal()}</strong> more for <strong>FREE delivery!</strong>
              </div>
            )}
            {getDelivery() === 0 && (
              <div className="delivery-banner free">
                🎉 Yay! You've got <strong>FREE delivery</strong> on this order!
              </div>
            )}

            {cart.map((item, index) => (
              <div key={index} className="cart-card">

                {/* Image */}
                <div className="cart-img-wrap">
                  <img src={item.image} alt={item.name} />
                </div>

                {/* Details */}
                <div className="cart-item-details">
                  <div className="cart-item-top">
                    <div>
                      <h3>{item.name}</h3>
                      <span className={`cart-type-badge ${item.type === "FRUIT" ? "fruit" : "veg"}`}>
                        {item.type === "FRUIT" ? "🍎 Fruit" : "🥦 Veggie"}
                      </span>
                      <p className="cart-item-weight">⚖️ {item.weight}</p>
                    </div>
                    <button
                      className="cart-remove-btn"
                      onClick={() => removeItem(item.name)}
                      title="Remove item"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="cart-item-bottom">
                    {/* Qty controls */}
                    <div className="qty-controls">
                      <button
                        className="qty-btn"
                        onClick={() => updateQty(item.name, -1)}
                      >
                        −
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQty(item.name, 1)}
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="cart-item-price">
                      <span className="item-total">₹{item.price * item.quantity}</span>
                      <span className="item-unit">₹{item.price} each</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Right: Order Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal ({getTotalItems()} items)</span>
                <span>₹{getSubtotal()}</span>
              </div>
              <div className="summary-row discount">
                <span>🎁 Discount (5%)</span>
                <span>− ₹{getDiscount()}</span>
              </div>
              <div className="summary-row">
                <span>🚚 Delivery</span>
                <span className={getDelivery() === 0 ? "free-tag" : ""}>
                  {getDelivery() === 0 ? "FREE" : `₹${getDelivery()}`}
                </span>
              </div>
              <div className="summary-divider" />
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>₹{getTotal()}</span>
              </div>
            </div>

            <div className="summary-savings">
              💰 You're saving <strong>₹{getDiscount()}</strong> on this order!
            </div>

            <button
              className="btn-checkout"
              onClick={() =>
                navigate("/register", {
                  state: { cart, totalAmount: getTotal() },
                })
              }
            >
              Proceed to Checkout →
            </button>

            <button
              className="btn-continue"
              onClick={() => navigate("/shop")}
            >
              ← Continue Shopping
            </button>

            {/* Trust badges */}
            <div className="trust-badges">
              <span>🔒 Secure</span>
              <span>🚚 Fast Delivery</span>
              <span>✅ Quality</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;