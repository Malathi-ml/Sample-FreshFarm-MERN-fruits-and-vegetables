import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/register.css";

const Register = () => {
  const location  = useLocation();
  const navigate  = useNavigate();

  const { cart = [], totalAmount = 0 } = location.state || {};

  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
    phone1: "",
    phone2: "",
  });

  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep]       = useState(1); // 1 = form, 2 = success

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Basic validation
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim())    newErrors.name    = "Full name is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim())    newErrors.city    = "City is required";
    if (!form.pincode.trim()) newErrors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(form.pincode)) newErrors.pincode = "Enter valid 6-digit pincode";
    if (!form.phone1.trim())  newErrors.phone1  = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone1)) newErrors.phone1 = "Enter valid 10-digit number";
    if (form.phone2 && !/^\d{10}$/.test(form.phone2)) newErrors.phone2 = "Enter valid 10-digit number";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    const orderData = {
      name:        form.name,
      address:     form.address,
      city:        form.city,
      pincode:     form.pincode,
      phone1:      form.phone1,
      phone2:      form.phone2,
      totalAmount,
      products:    cart.map((item) => ({
        name:     item.name,
        price:    item.price,
        quantity: item.quantity,
        image:    item.image,
        weight:   item.weight,
        type:     item.type,
      })),
    };

    try {
      const res = await axios.post("http://localhost:5000/api/orders", orderData);
      if (res.status === 201) {
        localStorage.removeItem("cart");
        setLoading(false);
        setStep(2);
      }
    } catch (err) {
      console.error("Order error:", err);
      setLoading(false);
      if (err.response?.data?.message) {
        setErrors({ submit: err.response.data.message });
      } else {
        setErrors({ submit: "Server not reachable. Please make sure the backend is running." });
      }
    }
  };

  const getSubtotal = () => cart.reduce((t, i) => t + i.price * i.quantity, 0);
  const getDiscount = () => Math.round(getSubtotal() * 0.05);
  const getDelivery = () => (getSubtotal() >= 500 ? 0 : 40);

  // ── Success screen ──
  if (step === 2) {
    return (
      <div className="reg-wrapper">
        <div className="success-screen">
          <div className="success-icon">🎉</div>
          <h1>Order Placed Successfully!</h1>
          <p>
            Thank you, <strong>{form.name}</strong>! Your order has been received
            and will be delivered to <strong>{form.city}</strong> soon.
          </p>

          <div className="success-details">
            <div className="success-row">
              <span>📦 Items</span>
              <span>{cart.reduce((t, i) => t + i.quantity, 0)}</span>
            </div>
            <div className="success-row">
              <span>💰 Total Paid</span>
              <span>₹{totalAmount}</span>
            </div>
            <div className="success-row">
              <span>📍 Deliver to</span>
              <span>{form.city} - {form.pincode}</span>
            </div>
            <div className="success-row">
              <span>📞 Contact</span>
              <span>{form.phone1}</span>
            </div>
          </div>

          <div className="success-items">
            <h3>Items Ordered</h3>
            {cart.map((item, i) => (
              <div key={i} className="success-item">
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
                <span>x{item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <button className="btn-back-home" onClick={() => navigate("/home")}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    );
  }

  // ── Checkout Form ──
  return (
    <div className="reg-wrapper">

      {/* Header */}
      <div className="reg-header">
        <div>
          <h1>🧾 Checkout</h1>
          <p>Fill in your delivery details to place the order</p>
        </div>
        <button className="btn-back-cart" onClick={() => navigate("/cart")}>
          ← Back to Cart
        </button>
      </div>

      <div className="reg-layout">

        {/* Left: Form */}
        <div className="reg-form-section">
          <form onSubmit={handleSubmit} className="reg-form" noValidate>

            {/* Delivery Info */}
            <div className="form-section-title">
              📍 Delivery Information
            </div>

            <div className="field-row">
              <div className="field">
                <label>Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <span className="field-error">⚠ {errors.name}</span>}
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label>Full Address <span className="required">*</span></label>
                <textarea
                  name="address"
                  placeholder="Door no, Street, Area..."
                  value={form.address}
                  onChange={handleChange}
                  rows={3}
                />
                {errors.address && <span className="field-error">⚠ {errors.address}</span>}
              </div>
            </div>

            <div className="field-row two-col">
              <div className="field">
                <label>City <span className="required">*</span></label>
                <input
                  type="text"
                  name="city"
                  placeholder="Your city"
                  value={form.city}
                  onChange={handleChange}
                />
                {errors.city && <span className="field-error">⚠ {errors.city}</span>}
              </div>
              <div className="field">
                <label>Pincode <span className="required">*</span></label>
                <input
                  type="text"
                  name="pincode"
                  placeholder="6-digit pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  maxLength={6}
                />
                {errors.pincode && <span className="field-error">⚠ {errors.pincode}</span>}
              </div>
            </div>

            {/* Contact Info */}
            <div className="form-section-title" style={{ marginTop: "24px" }}>
              📞 Contact Information
            </div>

            <div className="field-row two-col">
              <div className="field">
                <label>Phone Number <span className="required">*</span></label>
                <input
                  type="tel"
                  name="phone1"
                  placeholder="10-digit mobile number"
                  value={form.phone1}
                  onChange={handleChange}
                  maxLength={10}
                />
                {errors.phone1 && <span className="field-error">⚠ {errors.phone1}</span>}
              </div>
              <div className="field">
                <label>Alternate Phone <span className="optional">(optional)</span></label>
                <input
                  type="tel"
                  name="phone2"
                  placeholder="Alternate number"
                  value={form.phone2}
                  onChange={handleChange}
                  maxLength={10}
                />
                {errors.phone2 && <span className="field-error">⚠ {errors.phone2}</span>}
              </div>
            </div>

            {/* Payment note */}
            <div className="payment-note">
              💵 <strong>Cash on Delivery</strong> — Pay when your order arrives at your doorstep.
            </div>

            {errors.submit && (
              <div className="submit-error">⚠️ {errors.submit}</div>
            )}

            <button type="submit" className="btn-place-order" disabled={loading}>
              {loading ? (
                <><span className="spinner" /> Processing...</>
              ) : (
                <>✅ Place Order — ₹{totalAmount}</>
              )}
            </button>

          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="reg-summary">
          <h2>Order Summary</h2>

          {/* Items list */}
          <div className="reg-items">
            {cart.length === 0 ? (
              <p className="empty-cart-msg">No items in cart</p>
            ) : (
              cart.map((item, i) => (
                <div key={i} className="reg-item">
                  <img src={item.image} alt={item.name} />
                  <div className="reg-item-info">
                    <span className="reg-item-name">{item.name}</span>
                    <span className="reg-item-weight">{item.weight}</span>
                  </div>
                  <div className="reg-item-right">
                    <span className="reg-item-qty">x{item.quantity}</span>
                    <span className="reg-item-price">₹{item.price * item.quantity}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Price breakdown */}
          <div className="reg-price-rows">
            <div className="reg-price-row">
              <span>Subtotal</span>
              <span>₹{getSubtotal()}</span>
            </div>
            <div className="reg-price-row green">
              <span>🎁 Discount (5%)</span>
              <span>− ₹{getDiscount()}</span>
            </div>
            <div className="reg-price-row">
              <span>🚚 Delivery</span>
              <span className={getDelivery() === 0 ? "free-lbl" : ""}>
                {getDelivery() === 0 ? "FREE" : `₹${getDelivery()}`}
              </span>
            </div>
            <div className="reg-price-divider" />
            <div className="reg-price-row total">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>

          {/* Trust */}
          <div className="reg-trust">
            <span>🔒 Secure</span>
            <span>🚚 Fast Delivery</span>
            <span>✅ Quality</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;