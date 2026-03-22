import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/explore.css";

const Explore = () => {
  const navigate = useNavigate();

  // Lock scroll ONLY while on Explore page, restore when leaving
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const [mode, setMode] = useState("landing"); // "landing" | "login" | "register"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("ff_users")) || [];
      const found = users.find(
        (u) => u.email === form.email && u.password === form.password
      );
      if (found) {
        localStorage.setItem("ff_user", JSON.stringify(found));
        setLoading(false);
        navigate("/home");
      } else {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
      }
    }, 800);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("ff_users")) || [];
      const exists = users.find((u) => u.email === form.email);
      if (exists) {
        setError("This email is already registered. Please login.");
        setLoading(false);
        return;
      }
      const newUser = { name: form.name, email: form.email, password: form.password };
      users.push(newUser);
      localStorage.setItem("ff_users", JSON.stringify(users));
      localStorage.setItem("ff_user", JSON.stringify(newUser));
      setLoading(false);
      navigate("/home");
    }, 800);
  };

  return (
    <div className="explore-root">

      {/* Background image grid */}
      <div className="bg-grid">
        {[
          "/images/water.jpg",
          "/images/banana.jpg",
          "/images/blueberry.jpg",
          "/images/starberry.jpg",
          "/images/grapes.jpg",
          "/images/avocado.jpg",
          "/images/oranges.jpg",
          "/images/mushroom.jpg",
          "/images/carrot.jpg",
          "/images/apple.jpg",
          "/images/kiwi.jpg",
          "/images/beetroot.jpg",
        ].map((src, i) => (
          <div className="bg-cell" key={i}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>

      {/* Dark overlay */}
      <div className="bg-overlay" />

      {/* Top navbar */}
      <header className="explore-header">
        <div className="explore-logo">🌿 FreshFarm</div>
        <div className="explore-header-btns">
          <button className="hdr-btn ghost" onClick={() => setMode("login")}>Login</button>
          <button className="hdr-btn solid" onClick={() => setMode("register")}>Sign Up Free</button>
        </div>
      </header>

      {/* Main content */}
      <main className="explore-main">

        {/* LANDING */}
        {mode === "landing" && (
          <div className="landing-box">
            <span className="pill">🚜 Straight from the farm</span>
            <h1>
              The Freshest <br />
              <span className="accent">Fruits &amp; Vegetables</span><br />
              at Your Door
            </h1>
            <p>
              Handpicked daily. Delivered fast. Loved by thousands of families
              across Tamil Nadu.
            </p>

            <div className="landing-stats">
              <div className="lstat"><strong>500+</strong><span>Products</span></div>
              <div className="lstat-div" />
              <div className="lstat"><strong>5</strong><span>Cities</span></div>
              <div className="lstat-div" />
              <div className="lstat"><strong>10K+</strong><span>Customers</span></div>
              <div className="lstat-div" />
              <div className="lstat"><strong>100%</strong><span>Organic</span></div>
            </div>

            <div className="landing-actions">
              <button className="cta-btn" onClick={() => setMode("register")}>
                Get Started — It's Free
              </button>
              <button className="cta-btn-outline" onClick={() => setMode("login")}>
                I already have an account
              </button>
            </div>

            <div className="feature-pills">
              <span>🌿 Organic Certified</span>
              <span>🚚 Same-day Delivery</span>
              <span>💯 Quality Guaranteed</span>
              <span>🔒 Secure Checkout</span>
            </div>
          </div>
        )}

        {/* LOGIN */}
        {mode === "login" && (
          <div className="auth-card">
            <button className="back-btn" onClick={() => { setMode("landing"); setError(""); setForm({ name: "", email: "", password: "" }); }}>
              ← Back
            </button>
            <div className="auth-logo">🌿 FreshFarm</div>
            <h2>Welcome Back!</h2>
            <p className="auth-sub">Login to continue shopping fresh produce</p>

            <form onSubmit={handleLogin} className="auth-form">
              <div className="field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && <div className="auth-error">⚠️ {error}</div>}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? <span className="spinner" /> : "Login →"}
              </button>
            </form>

            <p className="auth-switch">
              Don't have an account?{" "}
              <span onClick={() => { setMode("register"); setError(""); setForm({ name: "", email: "", password: "" }); }}>
                Sign up here
              </span>
            </p>
          </div>
        )}

        {/* REGISTER */}
        {mode === "register" && (
          <div className="auth-card">
            <button className="back-btn" onClick={() => { setMode("landing"); setError(""); setForm({ name: "", email: "", password: "" }); }}>
              ← Back
            </button>
            <div className="auth-logo">🌿 FreshFarm</div>
            <h2>Create Account</h2>
            <p className="auth-sub">Join thousands of happy FreshFarm customers</p>

            <form onSubmit={handleRegister} className="auth-form">
              <div className="field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a strong password (min 6 chars)"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </div>

              {error && <div className="auth-error">⚠️ {error}</div>}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? <span className="spinner" /> : "Create Account →"}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account?{" "}
              <span onClick={() => { setMode("login"); setError(""); setForm({ name: "", email: "", password: "" }); }}>
                Login here
              </span>
            </p>
          </div>
        )}

      </main>

      {/* Bottom footer */}
      <footer className="explore-footer">
        <p>🌱 FreshFarm &nbsp;·&nbsp; Fresh from Tamil Nadu farms every morning &nbsp;·&nbsp; © 2025</p>
      </footer>

    </div>
  );
};

export default Explore;