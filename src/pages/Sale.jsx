import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';
import { useReveal } from '../hooks/useReveal';
import { SALE_PRODUCTS } from '../data/products';

const FILTER_TABS = [
  { key: 'all', label: 'All' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'accessories', label: 'Accessories' },
];

export default function Sale({ onAddCart, wishlist, toggleWishlist }) {
  useReveal();
  const [activeTab, setActiveTab] = useState('all');
  const [sort, setSort] = useState('featured');

  const filtered = SALE_PRODUCTS.filter(
    (p) => activeTab === 'all' || p.category === activeTab
  );
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div>
      {/* ── Hero ── */}
      <div className="collection-hero">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=85"
          alt="Sale"
          loading="eager"
        />
        <div className="container-aura collection-hero-content">
          <div className="breadcrumb-nav">
            Home &nbsp;/&nbsp; <span>Sale</span>
          </div>
          <h1 className="collection-hero-title">
            Exclusive<br /><em>Offers</em>
          </h1>
          <div className="collection-meta">
            <div className="meta-item">
              <strong>SS 2026</strong>Season
            </div>
            <div className="meta-divider" />
            <div className="meta-item">
              <strong>Up to –30%</strong>Savings
            </div>
            <div className="meta-divider" />
            <div className="meta-item">
              <strong>{SALE_PRODUCTS.length}</strong>Pieces
            </div>
          </div>
        </div>
      </div>

      {/* ── Savings Banner ── */}
      <div
        style={{
          background: 'var(--gold)',
          padding: '16px 0',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.72rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--white)',
            margin: 0,
          }}
        >
          End of Season Sale &nbsp;·&nbsp; Up to 30% off selected pieces &nbsp;·&nbsp; Free shipping over $120
        </p>
      </div>

      {/* ── Filter Bar ── */}
      <div className="filter-bar">
        <div
          className="container-aura d-flex justify-content-between align-items-center flex-wrap"
          style={{ gap: '12px' }}
        >
          <div className="d-flex flex-wrap" style={{ gap: '4px' }}>
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                className={`filter-tab${activeTab === tab.key ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="d-flex align-items-center" style={{ gap: '12px' }}>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--mid-grey)',
              }}
            >
              {sorted.length} pieces
            </span>
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Grid ── */}
      <section style={{ background: 'var(--charcoal)', padding: '80px 0 120px' }}>
        <div className="container-aura">
          <div className="row g-4">
            {sorted.map((product, i) => (
              <div
                key={product.id}
                className={`col-12 col-md-6 col-lg-3 reveal reveal-d${(i % 4) + 1}`}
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
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
