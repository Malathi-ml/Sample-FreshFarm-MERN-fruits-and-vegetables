import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/shop.css";

const products = [
  { name: "Watermelon",   type: "FRUIT",     description: "Juicy and refreshing, perfect for summer hydration.",         weight: "1 Kg",   price: 150, original: 200, discount: "25% OFF", image: "/images/water.jpg" },
  { name: "Banana",       type: "FRUIT",     description: "Fresh ripe bananas with a natural sweet taste.",               weight: "1 Kg",   price: 68,  original: 90,  discount: "24% OFF", image: "/images/banana.jpg" },
  { name: "Pomegranate",  type: "FRUIT",     description: "Bright red, juicy and sweet with a hint of tartness.",         weight: "150 Gm", price: 300, original: 400, discount: "25% OFF", image: "/images/gram.jpg" },
  { name: "Blueberry",    type: "FRUIT",     description: "Small, round and sweet, rich in antioxidants.",                weight: "150 Gm", price: 350, original: 450, discount: "22% OFF", image: "/images/blueberry.jpg" },
  { name: "Orange",       type: "FRUIT",     description: "Full of vitamin C, juicy and refreshing.",                     weight: "1 Kg",   price: 120, original: 200, discount: "40% OFF", image: "/images/oranges.jpg" },
  { name: "Papaya",       type: "FRUIT",     description: "Soft, sweet and rich in enzymes that aid digestion.",          weight: "1 Kg",   price: 80,  original: 130, discount: "38% OFF", image: "/images/pappaya.jpg" },
  { name: "Grapes",       type: "FRUIT",     description: "Juicy bite-sized fruits rich in antioxidants.",                weight: "1 Kg",   price: 90,  original: 140, discount: "36% OFF", image: "/images/grapes.jpg" },
  { name: "Avocado",      type: "FRUIT",     description: "Creamy and nutrient-dense, great for salads and spreads.",     weight: "500 Gm", price: 250, original: 400, discount: "38% OFF", image: "/images/avocado.jpg" },
  { name: "Strawberry",   type: "FRUIT",     description: "Juicy and sweet, packed with vitamins.",                       weight: "250 Gm", price: 200, original: 330, discount: "39% OFF", image: "/images/starberry.jpg" },
  { name: "Rambutan",     type: "FRUIT",     description: "Sweet tropical fruit with juicy flesh.",                       weight: "500 Gm", price: 300, original: 520, discount: "42% OFF", image: "/images/rambutan.jpg" },
  { name: "Mangosteen",   type: "FRUIT",     description: "Known as the queen of fruits with a sweet-tangy flavor.",      weight: "500 Gm", price: 350, original: 620, discount: "43% OFF", image: "/images/Mangosteen.jpg" },
  { name: "Cherry",       type: "FRUIT",     description: "Sweet and tart, rich in antioxidants.",                        weight: "250 Gm", price: 300, original: 540, discount: "44% OFF", image: "/images/cherry.jpg" },
  { name: "Pear",         type: "FRUIT",     description: "Sweet, juicy and fragrant, great for digestion.",              weight: "1 Kg",   price: 160, original: 280, discount: "43% OFF", image: "/images/pear.jpg" },
  { name: "Fig",          type: "FRUIT",     description: "Sweet and chewy, packed with minerals.",                       weight: "500 Gm", price: 200, original: 350, discount: "43% OFF", image: "/images/fig.jpg" },
  { name: "Lemon",        type: "FRUIT",     description: "Tart and tangy, rich in vitamin C.",                           weight: "500 Gm", price: 60,  original: 100, discount: "40% OFF", image: "/images/lemon.jpg" },
  { name: "Plum",         type: "FRUIT",     description: "Sweet and tangy, perfect for baking or snacking.",             weight: "500 Gm", price: 150, original: 220, discount: "32% OFF", image: "/images/plum.jpg" },
  { name: "Grapefruit",   type: "FRUIT",     description: "Tangy and refreshing, packed with vitamin C.",                 weight: "1 Kg",   price: 200, original: 300, discount: "33% OFF", image: "/images/grape fruit.jpg" },
  { name: "Quince",       type: "FRUIT",     description: "Aromatic and tart, often used in jams.",                       weight: "1 Kg",   price: 350, original: 450, discount: "22% OFF", image: "/images/quince.jpg" },
  { name: "Raspberry",    type: "FRUIT",     description: "Sweet and tangy, great for desserts.",                         weight: "250 Gm", price: 300, original: 420, discount: "28% OFF", image: "/images/raspberry.jpg" },
  { name: "Kiwi",         type: "FRUIT",     description: "Sweet, tangy and rich in vitamin C.",                          weight: "200 Gm", price: 250, original: 350, discount: "29% OFF", image: "/images/kiwi.jpg" },
  { name: "Jackfruit",    type: "FRUIT",     description: "Large tropical fruit with a sweet, fibrous texture.",          weight: "1 Kg",   price: 80,  original: 100, discount: "20% OFF", image: "/images/jackfruit.jpg" },
  { name: "Guava",        type: "FRUIT",     description: "Rich in vitamin C and fiber with a sweet-tart balance.",       weight: "1 Kg",   price: 120, original: 200, discount: "40% OFF", image: "/images/guava.jpg" },
  { name: "Apple",        type: "FRUIT",     description: "Crisp, sweet and high in dietary fiber.",                      weight: "1 Kg",   price: 150, original: 270, discount: "44% OFF", image: "/images/apple.jpg" },
  { name: "Capsicum",     type: "VEGETABLE", description: "Crunchy and colorful, rich in vitamins C and A.",              weight: "1 Kg",   price: 90,  original: 150, discount: "40% OFF", image: "/images/colour chile.jpg" },
  { name: "Ginger",       type: "VEGETABLE", description: "Spicy and fragrant, essential for curries, teas and more.",    weight: "250 Gm", price: 40,  original: 60,  discount: "33% OFF", image: "/images/Ginger.jpg" },
  { name: "Red Radish",   type: "VEGETABLE", description: "Crisp and spicy, perfect for salads and snacks.",              weight: "500 Gm", price: 35,  original: 55,  discount: "36% OFF", image: "/images/redraddish.jpg" },
  { name: "Cabbage",      type: "VEGETABLE", description: "Fresh and crunchy, rich in fiber and vitamins.",               weight: "1 Kg",   price: 45,  original: 75,  discount: "40% OFF", image: "/images/cabbage.jpg" },
  { name: "Mushroom",     type: "VEGETABLE", description: "Tender and flavorful, high in antioxidants and low in calories.", weight: "500 Gm", price: 120, original: 200, discount: "40% OFF", image: "/images/mushroom.jpg" },
  { name: "Chilli",       type: "VEGETABLE", description: "Vibrant green chillies, perfect for spicing up any dish.",     weight: "250 Gm", price: 25,  original: 45,  discount: "44% OFF", image: "/images/chile.jpg" },
  { name: "Carrot",       type: "VEGETABLE", description: "Sweet and crunchy, loaded with beta-carotene.",                weight: "1 Kg",   price: 55,  original: 80,  discount: "31% OFF", image: "/images/carrots.jpg" },
  { name: "Green Chilly", type: "VEGETABLE", description: "Spicy and flavorful, packed with vitamins and minerals.",      weight: "250 Gm", price: 20,  original: 35,  discount: "43% OFF", image: "/images/greenchilly.jpg" },
  { name: "Bittergourd",  type: "VEGETABLE", description: "Bitter yet nutritious, known for its health benefits.",        weight: "500 Gm", price: 50,  original: 70,  discount: "29% OFF", image: "/images/bittergourd.jpg" },
  { name: "Ladies Finger",type: "VEGETABLE", description: "Also known as okra, perfect for curries and stir-fries.",      weight: "500 Gm", price: 40,  original: 90,  discount: "55% OFF", image: "/images/ladiesfinger.jpg" },
  { name: "Beans",        type: "VEGETABLE", description: "Nutritious and versatile, packed with protein and fiber.",     weight: "500 Gm", price: 55,  original: 90,  discount: "39% OFF", image: "/images/beans.jpg" },
  { name: "Beetroot",     type: "VEGETABLE", description: "Sweet and earthy, high in fiber and antioxidants.",            weight: "1 Kg",   price: 60,  original: 85,  discount: "29% OFF", image: "/images/beetroot.jpg" },
  { name: "Brinjal",      type: "VEGETABLE", description: "Soft and versatile, perfect for roasting or rich curries.",    weight: "500 Gm", price: 45,  original: 70,  discount: "36% OFF", image: "/images/brinjal.jpg" },
  { name: "Snow Peas",    type: "VEGETABLE", description: "Sweet and crisp, ideal for stir-fries and salads.",            weight: "250 Gm", price: 65,  original: 90,  discount: "28% OFF", image: "/images/snowpea.jpg" },
  { name: "Onion",        type: "VEGETABLE", description: "A staple in most dishes, great for soups, stews and curries.", weight: "1 Kg",   price: 50,  original: 80,  discount: "37% OFF", image: "/images/onion.jpg" },
];

const SORT_OPTIONS = [
  { label: "Default",        value: "default" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
  { label: "Name: A → Z",   value: "name_asc" },
];

const Shop = () => {
  const navigate = useNavigate();
  const [search, setSearch]     = useState("");
  const [filter, setFilter]     = useState("ALL");   // ALL | FRUIT | VEGETABLE
  const [sort, setSort]         = useState("default");
  const [toast, setToast]       = useState("");
  const [cartCount, setCartCount] = useState(
    () => (JSON.parse(localStorage.getItem("cart")) || []).length
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const addToFavorites = (product) => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.find((i) => i.name === product.name)) {
      favs.push(product);
      localStorage.setItem("favorites", JSON.stringify(favs));
      showToast(`❤️  ${product.name} added to Favorites!`);
    } else {
      showToast(`${product.name} is already in Favorites`);
    }
  };

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((i) => i.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartCount(cart.length);
    showToast(`🛒  ${product.name} added to Cart!`);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (filter !== "ALL") list = list.filter((p) => p.type === filter);
    if (search.trim())    list = list.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "price_asc")  list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name_asc")   list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [search, filter, sort]);

  return (
    <div className="shop-wrapper">

      {/* ── Toast notification ── */}
      {toast && <div className="shop-toast">{toast}</div>}

      {/* ── Page Header ── */}
      <div className="shop-header">
        <div className="shop-header-text">
          <h1>🛍️ Fresh Shop</h1>
          <p>Farm-fresh fruits &amp; vegetables delivered to your door</p>
        </div>
        <button className="cart-float-btn" onClick={() => navigate("/cart")}>
          🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>

      {/* ── Controls Bar ── */}
      <div className="shop-controls">
        {/* Search */}
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search fruits, vegetables..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="clear-btn" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="filter-tabs">
          {["ALL", "FRUIT", "VEGETABLE"].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "ALL" ? "🌈 All" : f === "FRUIT" ? "🍎 Fruits" : "🥦 Vegetables"}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* ── Results count ── */}
      <div className="results-info">
        Showing <strong>{filtered.length}</strong> of {products.length} products
        {filter !== "ALL" && <span className="filter-chip">{filter === "FRUIT" ? "🍎 Fruits" : "🥦 Vegetables"} <button onClick={() => setFilter("ALL")}>✕</button></span>}
        {search && <span className="filter-chip">"{search}" <button onClick={() => setSearch("")}>✕</button></span>}
      </div>

      {/* ── Product Grid ── */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>🔍</span>
          <h3>No products found</h3>
          <p>Try a different search or filter</p>
          <button onClick={() => { setSearch(""); setFilter("ALL"); }}>Clear Filters</button>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((product, index) => (
            <div key={index} className="product-card">
              {/* Discount badge */}
              <div className="card-discount">{product.discount}</div>

              {/* Type badge */}
              <div className={`card-type ${product.type === "FRUIT" ? "fruit" : "veg"}`}>
                {product.type === "FRUIT" ? "🍎 Fruit" : "🥦 Veggie"}
              </div>

              {/* Image */}
              <div className="card-img-wrap">
                <img src={product.image} alt={product.name} />
              </div>

              {/* Info */}
              <div className="card-body">
                <h3>{product.name}</h3>
                <p className="card-desc">{product.description}</p>
                <div className="card-meta">
                  <span className="card-weight">⚖️ {product.weight}</span>
                  <div className="card-price">
                    <span className="price-now">₹{product.price}</span>
                    <span className="price-old">₹{product.original}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="card-actions">
                <button
                  className="btn-fav"
                  onClick={() => addToFavorites(product)}
                  title="Add to Favorites"
                >
                  ❤️ Favourite
                </button>
                <button
                  className="btn-cart"
                  onClick={() => addToCart(product)}
                  title="Add to Cart"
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

export default Shop;