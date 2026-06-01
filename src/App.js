import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartPanel from './components/CartPanel';
import Payment from './pages/Payment';

import Home from './pages/Home';
import MensCollection from './pages/MensCollection';
import WomensCollection from './pages/WomensCollection';
import Accessories from './pages/Accessories';
import Sale from './pages/Sale';
import Contact from './pages/Contact';
import Favorites from './pages/Favorites';

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

// Back-to-top button (global)
function BackTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <button
      className={`back-top${visible ? ' visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <i className="bi bi-arrow-up"></i>
    </button>
  );
}

function AppContent() {
  // ── Global State ──────────────────────────────────────
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState(new Set());

  // ── Cart Actions ──────────────────────────────────────
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  // ── Wishlist Actions ──────────────────────────────────
  const toggleWishlist = useCallback((id) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // Shared props passed to all pages
  const pageProps = { onAddCart: addToCart, wishlist, toggleWishlist };

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home {...pageProps} />} />
        <Route path="/men" element={<MensCollection {...pageProps} />} />
        <Route path="/women" element={<WomensCollection {...pageProps} />} />
        <Route path="/accessories" element={<Accessories {...pageProps} />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/sale" element={<Sale {...pageProps} />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/favorites"
          element={
            <Favorites
              wishlist={wishlist}
              onAddCart={addToCart}
              toggleWishlist={toggleWishlist}
            />
          }
        />
        
        {/* ── NEW ROUTE: Tell React to load the login page here ── */}
        <Route path="/login" element={<login />} />

        {/* Fallback */}
        <Route path="*" element={<Home {...pageProps} />} />
      </Routes>

      <Footer />

      <CartPanel
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
      />

      <BackTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}