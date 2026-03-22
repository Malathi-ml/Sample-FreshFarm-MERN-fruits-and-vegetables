import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

const products = [
  { name: "Blueberry", type: "FRUIT", price: 350, original: 450, image: "/images/blueberry.jpg", discount: "22% OFF" },
  { name: "Banana", type: "FRUIT", price: 68, original: 90, image: "/images/banana.jpg", discount: "24% OFF" },
  { name: "Mushroom", type: "VEGETABLE", price: 150, original: 250, image: "/images/mushroom.jpg", discount: "40% OFF" },
  { name: "Strawberry", type: "FRUIT", price: 300, original: 500, image: "/images/starberry.jpg", discount: "40% OFF" },
  { name: "Carrot", type: "VEGETABLE", price: 80, original: 120, image: "/images/carrots.jpg", discount: "33% OFF" },
  { name: "Corn", type: "VEGETABLE", price: 100, original: 150, image: "/images/corn.jpg", discount: "33% OFF" },
];

const cities = [
  {
    name: "Chennai",
    image: "https://media.istockphoto.com/id/1226340114/photo/puratchi-thalaivar-dr-mgr-central-railway-station-chennai-central-railway-station-india.jpg?b=1&s=170x170&k=20&c=iyAmRcBlm1HRf9DYXZWo4-v8qVaMCteFlJYTW0dQJUI=",
    tag: "Metro City",
  },
  {
    name: "Madurai",
    image: "https://t4.ftcdn.net/jpg/17/34/17/43/240_F_1734174323_SIQbLAau8RTUPLXZuvk9UjiffILjcBud.jpg",
    tag: "Temple City",
  },
  {
    name: "Tirunelveli",
    image: "https://jessiea28.neocities.org/tvl/5f7e109766c4e85576e3aeeb8338c54c.jpg",
    tag: "Halwa City",
  },
  {
    name: "Coimbatore",
    image: "https://www.shutterstock.com/image-vector/coimbatore-city-clock-tower-icon-600nw-2266034565.jpg",
    tag: "Manchester of South",
  },
  {
    name: "Tenkasi",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3f-juvq3CYYbf5WqGc5yUFpuYqt2zQxrfFQ&s",
    tag: "Waterfall City",
  },
];

const features = [
  { icon: "🌿", title: "100% Organic", desc: "Sourced directly from certified organic farms." },
  { icon: "🚚", title: "Fast Delivery", desc: "Same-day delivery within your city." },
  { icon: "💰", title: "Best Prices", desc: "Farm-fresh produce at unbeatable prices." },
  { icon: "🔒", title: "Secure Orders", desc: "Safe payments and easy returns guaranteed." },
];

const Home = () => {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let direction = 1;

    const autoScroll = setInterval(() => {
      scrollContainer.scrollLeft += direction * 3;

      if (
        scrollContainer.scrollLeft + scrollContainer.clientWidth >=
        scrollContainer.scrollWidth
      ) {
        direction = -1;
      }
      if (scrollContainer.scrollLeft <= 0) {
        direction = 1;
      }
    }, 15);

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <span className="hero-badge">🌱 Farm Fresh Every Day</span>
          <h1>Fresh, Organic &amp; <span className="highlight">Farm-Picked</span></h1>
          <p>Delivering nature's best straight to your doorstep. Handpicked daily from local farms.</p>
          <div className="hero-stats">
            <div className="stat"><strong>500+</strong><span>Products</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>5</strong><span>Cities</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>10K+</strong><span>Happy Customers</span></div>
          </div>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => navigate("/shop")}>
              🛒 Shop Now
            </button>
            <button className="secondary-btn" onClick={() => navigate("/shop")}>
              Explore Products →
            </button>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-wrapper">
            <img src="/images/page.jpg" alt="Fresh Fruits and Vegetables" />
            <div className="floating-badge badge-1">🍓 Fresh Today</div>
            <div className="floating-badge badge-2">✅ Organic</div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="features-strip">
        {features.map((f, i) => (
          <div className="feature-item" key={i}>
            <span className="feature-icon">{f.icon}</span>
            <div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Cities */}
      <section className="cities">
        <div className="section-header">
          <h2>We Deliver In</h2>
          <p>Bringing freshness to your city</p>
        </div>
        <div className="city-list">
          {cities.map((city, i) => (
            <div className="city-card" key={i}>
              <div className="city-img-wrapper">
                <img src={city.image} alt={city.name} />
                <span className="city-tag">{city.tag}</span>
              </div>
              <span className="city-name">{city.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="best-sellers">
        <div className="section-header">
          <h2>Best Sellers</h2>
          <p>Our most loved farm-fresh picks</p>
        </div>

        <div className="products-scroll" ref={scrollRef}>
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <span className={`badge ${index % 2 === 0 ? "new" : "trending"}`}>
                {index % 2 === 0 ? "🆕 New" : "🔥 Trending"}
              </span>
              <span className="discount">{product.discount}</span>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <span className="product-type">{product.type}</span>
              <p className="price">
                ₹{product.price}{" "}
                <span className="original">₹{product.original}</span>
              </p>
            </div>
          ))}

          <div className="scroll-arrow" onClick={() => navigate("/shop")}>
            <span>View All →</span>
          </div>
        </div>

        <div className="view-more-wrapper">
          <button className="view-more-btn" onClick={() => navigate("/shop")}>
            View All Products
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <div className="section-header">
          <h2>Why Choose FreshFarm?</h2>
          <p>We care about quality, sustainability, and your health</p>
        </div>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">🌾</div>
            <h3>Directly from Farmers</h3>
            <p>We partner with local farmers to bring you produce harvested at peak freshness — no middlemen.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🧪</div>
            <h3>Quality Checked</h3>
            <p>Every product goes through a strict quality inspection before reaching your doorstep.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">♻️</div>
            <h3>Eco-Friendly Packaging</h3>
            <p>We use 100% biodegradable packaging to reduce our environmental footprint.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>🌿 FreshFarm</h3>
            <p>Your trusted source for fresh, organic, and farm-picked produce delivered to your door.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li onClick={() => navigate("/home")}>Home</li>
              <li onClick={() => navigate("/shop")}>Shop</li>
              <li onClick={() => navigate("/cart")}>Cart</li>
              <li onClick={() => navigate("/favorites")}>Favorites</li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <p>📧 support@freshfarm.in</p>
            <p>📞 +91 98765 43210</p>
            <p>📍 Madurai, Tamil Nadu</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 FreshFarm. All Rights Reserved. Made with ❤️ in Tamil Nadu.</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;