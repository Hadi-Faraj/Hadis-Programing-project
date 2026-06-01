import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useReveal } from '../hooks/useReveal';
import { PRODUCTS, SALE_PRODUCTS } from '../data/products';

const ALL_PRODUCTS = [
  ...PRODUCTS,
  ...SALE_PRODUCTS.filter((sp) => !PRODUCTS.find((p) => p.id === sp.id)),
];

export default function Favorites({ wishlist, onAddCart, toggleWishlist }) {
  useReveal();

  const favProducts = ALL_PRODUCTS.filter((p) => wishlist.has(p.id));

  return (
    <div style={{ background: 'var(--charcoal)', minHeight: '100vh', paddingBottom: '80px' }}>

      {/* ── Hero ── */}
      <div
        style={{
          background:
            'linear-gradient(to bottom, rgba(26,26,26,0.2), rgba(26,26,26,0.85)), url(https://images.unsplash.com/photo-1441984908747-50f989974b45?w=1600&q=80) center/cover',
          minHeight: '45vh',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <div className="container-aura" style={{ paddingBottom: '60px' }}>
          <div className="breadcrumb-nav">
            Home &nbsp;/&nbsp; <span>Favorites</span>
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem,6vw,5rem)',
              fontWeight: 300,
              color: 'var(--ivory)',
              lineHeight: 0.9,
            }}
          >
            Your{' '}
            <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Curated</em>
            <br />
            Selection
          </h1>
        </div>
      </div>

      {/* ── Content ── */}
      <section style={{ padding: '80px 0' }}>
        <div className="container-aura">

          {/* Header row */}
          <div
            className="d-flex justify-content-between align-items-end mb-5"
            style={{ flexWrap: 'wrap', gap: '16px' }}
          >
            <div>
              <span className="section-label">Member Wishlist</span>
              <h2 className="section-title light">Saved Items</h2>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: 'var(--mid-grey)',
                textTransform: 'uppercase',
              }}
            >
              {favProducts.length} {favProducts.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>

          {/* Empty state */}
          {favProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
              <i
                className="bi bi-heart"
                style={{
                  fontSize: '4rem',
                  color: 'rgba(255,255,255,0.1)',
                  display: 'block',
                  marginBottom: '24px',
                }}
              ></i>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--ivory)',
                  fontSize: '1.8rem',
                  marginBottom: '12px',
                }}
              >
                Nothing saved yet
              </h3>
              <p
                style={{
                  color: 'var(--mid-grey)',
                  fontSize: '0.85rem',
                  letterSpacing: '0.1em',
                  marginBottom: '32px',
                }}
              >
                Browse our collections and heart the pieces you love.
              </p>
              <Link to="/" className="btn-aura light">
                <span>Start Browsing</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          ) : (
            <>
              <div className="row g-4">
                {favProducts.map((product, i) => (
                  <div
                    key={product.id}
                    className={`col-12 col-md-6 col-lg-4 reveal reveal-d${(i % 3) + 1}`}
                  >
                    <ProductCard
                      product={product}
                      onAddCart={onAddCart}
                      wishlist={wishlist}
                      toggleWishlist={toggleWishlist}
                    />
                  </div>
                ))}
              </div>

              {/* Continue browsing */}
              <div className="text-center mt-5 pt-4 reveal">
                <Link to="/" className="btn-aura light">
                  <span>Continue Browsing</span>
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
