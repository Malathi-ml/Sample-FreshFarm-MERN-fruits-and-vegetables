import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Explore  from "./pages/Explore";
import Home     from "./pages/Home";
import Shop     from "./pages/Shop";
import Favorites from "./pages/Favorites";
import Cart     from "./pages/Cart";
import Register from "./pages/Register";
import Order    from "./pages/Order";
import { Navbar } from "./components/Navbar";

// Protect routes — redirect to login if not logged in
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("ff_user");
  return user ? children : <Navigate to="/" replace />;
};

function AppWrapper() {
  const location = useLocation();

  // Hide navbar on Explore page only
  const hideNavbar = location.pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public */}
        <Route path="/"         element={<Explore />} />

        {/* Protected — need to be logged in */}
        <Route path="/home"     element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/shop"     element={<ProtectedRoute><Shop /></ProtectedRoute>} />
        <Route path="/cart"     element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/favorites"element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
        <Route path="/register" element={<ProtectedRoute><Register /></ProtectedRoute>} />
        <Route path="/orders"   element={<ProtectedRoute><Order /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;