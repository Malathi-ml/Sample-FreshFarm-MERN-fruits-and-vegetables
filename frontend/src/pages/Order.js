import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/order.css";

const statusSteps = ["Pending", "Confirmed", "Out for Delivery", "Delivered"];

const statusColor = {
  Pending:          { bg: "#fff3e0", color: "#e65100", dot: "#ff9800" },
  Confirmed:        { bg: "#e3f2fd", color: "#1565c0", dot: "#1976d2" },
  "Out for Delivery":{ bg: "#f3e5f5", color: "#6a1b9a", dot: "#9c27b0" },
  Delivered:        { bg: "#e8f5e9", color: "#1b5e20", dot: "#4caf50" },
};

const Order = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");
  const [expanded, setExpanded] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        setOrders(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Could not load orders. Make sure the backend server is running.");
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  };

  const getStepIndex = (status) => statusSteps.indexOf(status);

  // ── Loading ──
  if (loading) {
    return (
      <div className="order-wrapper">
        <div className="order-loading">
          <div className="loading-spinner" />
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  // ── Error ──
  if (error) {
    return (
      <div className="order-wrapper">
        <div className="order-error">
          <span>⚠️</span>
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-wrapper">

      {/* Header */}
      <div className="order-header">
        <div>
          <h1>📦 My Orders</h1>
          <p>
            {orders.length > 0
              ? `You have ${orders.length} order${orders.length > 1 ? "s" : ""}`
              : "No orders placed yet"}
          </p>
        </div>
        <button className="btn-shop-now" onClick={() => navigate("/shop")}>
          🛍️ Shop More
        </button>
      </div>

      {/* Empty State */}
      {orders.length === 0 ? (
        <div className="order-empty">
          <div className="order-empty-icon">📦</div>
          <h2>No orders yet!</h2>
          <p>You haven't placed any orders. Start shopping to see your orders here.</p>
          <button onClick={() => navigate("/shop")}>🛍️ Go to Shop</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const stepIndex = getStepIndex(order.status);
            const sc        = statusColor[order.status] || statusColor["Pending"];
            const isOpen    = expanded === order._id;

            return (
              <div key={order._id} className="order-card">

                {/* Card Top */}
                <div
                  className="order-card-top"
                  onClick={() => toggleExpand(order._id)}
                >
                  {/* Left info */}
                  <div className="order-meta">
                    <div className="order-id">
                      Order <span>#{order._id.slice(-6).toUpperCase()}</span>
                    </div>
                    <div className="order-date">🕐 {formatDate(order.date)}</div>
                    <div className="order-customer">
                      👤 {order.name} &nbsp;·&nbsp; 📍 {order.city} - {order.pincode}
                    </div>
                  </div>

                  {/* Right: status + total */}
                  <div className="order-right">
                    <span
                      className="order-status-badge"
                      style={{ background: sc.bg, color: sc.color }}
                    >
                      <span
                        className="status-dot"
                        style={{ background: sc.dot }}
                      />
                      {order.status}
                    </span>
                    <div className="order-total">₹{order.totalAmount}</div>
                    <div className="order-items-count">
                      {order.products.reduce((t, p) => t + p.quantity, 0)} items
                    </div>
                    <span className="expand-icon">{isOpen ? "▲" : "▼"}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="order-progress">
                  {statusSteps.map((step, i) => (
                    <React.Fragment key={step}>
                      <div className="progress-step">
                        <div
                          className={`progress-dot ${i <= stepIndex ? "done" : ""}`}
                        >
                          {i <= stepIndex ? "✓" : i + 1}
                        </div>
                        <span className={i <= stepIndex ? "active-label" : ""}>
                          {step}
                        </span>
                      </div>
                      {i < statusSteps.length - 1 && (
                        <div
                          className={`progress-line ${i < stepIndex ? "done" : ""}`}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Expandable: Order Details */}
                {isOpen && (
                  <div className="order-details">

                    {/* Products */}
                    <div className="order-products">
                      <h4>🛍️ Items Ordered</h4>
                      <div className="order-products-grid">
                        {order.products.map((p, i) => (
                          <div key={i} className="order-product-item">
                            <img src={p.image} alt={p.name} />
                            <div className="op-info">
                              <span className="op-name">{p.name}</span>
                              <span className="op-weight">{p.weight}</span>
                            </div>
                            <div className="op-right">
                              <span className="op-qty">x{p.quantity}</span>
                              <span className="op-price">₹{p.price * p.quantity}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery & Price Info */}
                    <div className="order-info-row">

                      <div className="order-delivery-info">
                        <h4>📍 Delivery Details</h4>
                        <p><strong>Name:</strong> {order.name}</p>
                        <p><strong>Address:</strong> {order.address}</p>
                        <p><strong>City:</strong> {order.city} — {order.pincode}</p>
                        <p><strong>Phone:</strong> {order.phone1}</p>
                        {order.phone2 && <p><strong>Alt Phone:</strong> {order.phone2}</p>}
                      </div>

                      <div className="order-price-info">
                        <h4>💰 Price Breakdown</h4>
                        <div className="op-price-row">
                          <span>Items Total</span>
                          <span>₹{order.products.reduce((t, p) => t + p.price * p.quantity, 0)}</span>
                        </div>
                        <div className="op-price-row green">
                          <span>🎁 Discount</span>
                          <span>− ₹{Math.round(order.products.reduce((t, p) => t + p.price * p.quantity, 0) * 0.05)}</span>
                        </div>
                        <div className="op-price-row">
                          <span>🚚 Delivery</span>
                          <span>{order.totalAmount >= 500 ? "FREE" : "₹40"}</span>
                        </div>
                        <div className="op-price-divider" />
                        <div className="op-price-row total">
                          <span>Total Paid</span>
                          <span>₹{order.totalAmount}</span>
                        </div>
                        <p className="payment-method">💵 Cash on Delivery</p>
                      </div>

                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default Order;