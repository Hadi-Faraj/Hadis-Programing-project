import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ cartCount, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const searchRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchActive && searchRef.current) searchRef.current.focus();
  }, [searchActive]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Men', path: '/men' },
    { label: 'Women', path: '/women' },
    { label: 'Accessories', path: '/accessories' },
    { label: 'Sale', path: '/sale' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`site-nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Brand */}
        <Link to="/" className="nav-brand">
          AUR<span>A</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
  {navLinks.map((link) => (
    <li key={link.path}>
      <Link
        to={link.path}
        className={location.pathname === link.path ? 'active' : ''}
      >
        {link.label}
      </Link>
    </li>
  ))}
</ul>

        {/* Right Icons */}
        <div className="nav-icons d-flex align-items-center gap-1">
          {/* Search */}
          <div className="search-wrapper">
            <input
              ref={searchRef}
              type="text"
              className={`search-input${searchActive ? ' active' : ''}`}
              placeholder="Search..."
            />
            <button
              className="search-btn"
              onClick={() => setSearchActive((v) => !v)}
              aria-label="Toggle search"
            >
              <i className="bi bi-search"></i>
            </button>
          </div>
           {/* Login */}
  <Link to="/Login" className="nav-icon-btn" aria-label="Account">
    <i className="bi bi-person"></i>
  </Link>

          {/* Wishlist */}
          <Link to="/favorites" className="nav-icon-btn" aria-label="Favorites">
            <i className="bi bi-heart"></i>
          </Link>

          {/* Cart */}
          <button
            className="nav-icon-btn position-relative"
            onClick={onCartOpen}
            aria-label="Open cart"
          >
            <i className="bi bi-bag"></i>
            <span className="cart-badge">{cartCount}</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            className="navbar-toggler-aura"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <i className={`bi bi-${menuOpen ? 'x' : 'list'}`}></i>
          </button>
        </div>
      </div>
    </nav>
  );
}
