import React, { useState } from 'react';
import ProductCard from './ProductCard';
import Newsletter from './Newsletter';
import { useReveal } from '../hooks/useReveal';

const INFO_ITEMS = [
  ['bi-truck', 'Free Shipping Over $120'],
  ['bi-shield-check', 'Genuine Materials'],
  ['bi-arrow-return-left', '30-Day Returns'],
  ['bi-gift', 'Gift Wrapping Available'],
];

export default function CollectionLayout({
  title,
  heroImg,
  heroTitle,      // HTML string e.g. "Men's<br/><em>Edit</em>"
  metaItems,      // [{ value, label }, ...]
  filterTabs,     // [{ key, label }, ...]
  products,
  onAddCart,
  wishlist,
  toggleWishlist,
  featuredBanner, // { title (HTML), desc, img } or null
}) {
  useReveal();
  const [activeTab, setActiveTab] = useState('all');
  const [sort, setSort] = useState('featured');

  const filtered = products.filter(
    (p) => activeTab === 'all' || p.category === activeTab || p.subCat === activeTab
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div>
      {/* ── Collection Hero ── */}
      <div className="collection-hero">
        <img src={heroImg} alt={title} loading="eager" />
        <div className="container-aura collection-hero-content">
          <div className="breadcrumb-nav">
            Home &nbsp;/&nbsp; <span>{title}</span>
          </div>
          <h1
            className="collection-hero-title"
            dangerouslySetInnerHTML={{ __html: heroTitle }}
          />
          <div className="collection-meta">
            {metaItems.map((m, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="meta-divider" />}
                <div className="meta-item">
                  <strong>{m.value}</strong>
                  {m.label}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ── Info Strip ── */}
      <div className="info-strip">
        <div className="info-strip-inner">
          {INFO_ITEMS.map(([icon, text]) => (
            <div key={text} className="info-strip-item">
              <i className={`bi ${icon}`}></i> {text}
            </div>
          ))}
        </div>
      </div>

      {/* ── Filter Bar ── */}
      <div className="filter-bar">
        <div
          className="container-aura d-flex justify-content-between align-items-center flex-wrap"
          style={{ gap: '12px' }}
        >
          <div className="d-flex flex-wrap" style={{ gap: '4px' }}>
            {filterTabs.map((tab) => (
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

      {/* ── Collection Grid ── */}
      <section style={{ background: 'var(--charcoal)', padding: '80px 0 120px' }}>
        <div className="container-aura">
          {/* Featured Banner */}
          {featuredBanner && (
            <div className="featured-banner reveal">
              <div className="featured-banner-text">
                <span className="section-label">Signature Piece</span>
                <h2
                  className="section-title light"
                  dangerouslySetInnerHTML={{ __html: featuredBanner.title }}
                />
                <div className="divider-gold" />
                <p>{featuredBanner.desc}</p>
                <button className="btn-aura light">
                  <span>Shop the Look</span>
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
              <div className="featured-banner-img">
                <img src={featuredBanner.img} alt="Featured" />
              </div>
            </div>
          )}

          {/* Product Grid */}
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
