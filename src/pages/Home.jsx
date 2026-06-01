import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';
import { useReveal } from '../hooks/useReveal';
import { PRODUCTS } from '../data/products';

const CATEGORY_CARDS = [
  {
    img: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80',
    label: 'New Season',
    title: "Men's\nEssentials",
    path: '/men',
    count: '14 pieces',
    height: '520px',
  },
  {
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    label: 'Curated',
    title: "Women's\nEdit",
    path: '/women',
    count: '12 pieces',
    height: '520px',
  },
  {
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    label: 'Accessories',
    title: 'Bags &\nAccessories',
    path: '/accessories',
    count: '12 pieces',
    height: '300px',
  },
  {
    img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80',
    label: 'Step Up',
    title: 'Footwear',
    path: '/women',
    count: '5 pieces',
    height: '300px',
  },
  {
    img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80',
    label: 'Active Life',
    title: 'Sport &\nActive',
    path: '/sale',
    count: '4 pieces',
    height: '300px',
  },
];

export default function Home({ onAddCart, wishlist, toggleWishlist }) {
  useReveal();
  const navigate = useNavigate();
  const featured = PRODUCTS.slice(0, 8);

  return (
    <div>
      {/* ── Split Hero ── */}
      <section className="hero-split">
        <div className="hero-panel" onClick={() => navigate('/men')}>
          <img
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&q=80"
            alt="Men's Collection"
            loading="eager"
          />
          <div className="hero-content">
            <span className="hero-eyebrow">SS 2026 Collection</span>
            <h1 className="hero-heading">
              Men's<br /><em>Edit</em>
            </h1>
            <div className="hero-cta">
              <button
                className="btn-aura light"
                onClick={(e) => { e.stopPropagation(); navigate('/men'); }}
              >
                <span>Explore</span>
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="hero-divider">
          <div className="hero-vs">vs</div>
        </div>

        <div className="hero-panel" onClick={() => navigate('/women')}>
          <img
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&q=80"
            alt="Women's Collection"
            loading="eager"
          />
          <div className="hero-content">
            <span className="hero-eyebrow">SS 2026 Collection</span>
            <h1 className="hero-heading">
              Women's<br /><em>Edit</em>
            </h1>
            <div className="hero-cta">
              <button
                className="btn-aura light"
                onClick={(e) => { e.stopPropagation(); navigate('/women'); }}
              >
                <span>Explore</span>
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[1, 2].map((n) => (
            <span key={n} className="marquee-item">
              <i className="bi bi-dot"></i>Free Shipping Over $120
              <i className="bi bi-dot"></i>New Arrivals Weekly
              <i className="bi bi-dot"></i>Sustainable Materials
              <i className="bi bi-dot"></i>Easy Returns
              <i className="bi bi-dot"></i>Members Get 15% Off
              <i className="bi bi-dot"></i>Curated Essentials
            </span>
          ))}
        </div>
      </div>

      {/* ── Category Cards ── */}
      <section style={{ padding: '100px 0', background: 'var(--ivory-dark)' }}>
        <div className="container-aura">
          <div className="reveal mb-5">
            <span className="section-label">Shop by Category</span>
            <h2 className="section-title">
              Dressed for<br /><em>Every Occasion</em>
            </h2>
            <div className="divider-gold" />
          </div>
          <div className="row g-4">
            {/* Large cards */}
            {CATEGORY_CARDS.slice(0, 2).map((card, i) => (
              <div key={card.path + i} className={`col-12 col-md-6 reveal reveal-d${i + 1}`}>
                <div
                  onClick={() => navigate(card.path)}
                  style={{ position: 'relative', overflow: 'hidden', height: card.height, cursor: 'pointer' }}
                >
                  <img src={card.img} alt={card.title} style={{ height: '100%', transition: 'transform .8s' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(170deg,rgba(26,26,26,0) 40%,rgba(26,26,26,.75) 100%)' }} />
                  <span style={{ position: 'absolute', top: '28px', right: '28px', fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'rgba(245,240,232,0.7)', textTransform: 'uppercase', zIndex: 2 }}>
                    {card.count}
                  </span>
                  <div style={{ position: 'absolute', bottom: '40px', left: '36px', right: '36px', zIndex: 2, color: 'var(--white)' }}>
                    <span className="section-label" style={{ color: 'var(--gold-light)' }}>{card.label}</span>
                    <h3 style={{ fontSize: '2.4rem', fontWeight: 300, color: 'var(--white)', marginBottom: '20px', lineHeight: '1.1', whiteSpace: 'pre-line' }}>
                      {card.title}
                    </h3>
                    <button className="btn-aura light" onClick={(e) => { e.stopPropagation(); navigate(card.path); }}>
                      <span>Shop Now</span><i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Small cards */}
            {CATEGORY_CARDS.slice(2).map((card, i) => (
              <div key={card.path + i + 2} className={`col-12 col-md-4 reveal reveal-d${i + 1}`}>
                <div
                  onClick={() => navigate(card.path)}
                  style={{ position: 'relative', overflow: 'hidden', height: card.height, cursor: 'pointer' }}
                >
                  <img src={card.img} alt={card.title} style={{ height: '100%', transition: 'transform .8s' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(170deg,rgba(26,26,26,0) 40%,rgba(26,26,26,.75) 100%)' }} />
                  <div style={{ position: 'absolute', bottom: '28px', left: '28px', right: '28px', zIndex: 2, color: 'var(--white)' }}>
                    <span className="section-label" style={{ color: 'var(--gold-light)', fontSize: '0.6rem' }}>{card.label}</span>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 300, color: 'var(--white)', marginBottom: '12px', lineHeight: '1.1', whiteSpace: 'pre-line' }}>
                      {card.title}
                    </h3>
                    <button
                      className="btn-aura light"
                      style={{ padding: '10px 22px', fontSize: '0.65rem' }}
                      onClick={(e) => { e.stopPropagation(); navigate(card.path); }}
                    >
                      <span>View All</span><i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── New Arrivals Grid ── */}
      <section style={{ background: 'var(--charcoal)', padding: '100px 0' }}>
        <div className="container-aura">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
            <div className="reveal">
              <span className="section-label">Featured</span>
              <h2 className="section-title light">New Arrivals</h2>
              <div className="divider-gold" />
            </div>
            <Link to="/men" className="btn-aura gold reveal">
              <span>View All</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
          <div className="row g-4">
            {featured.map((product, i) => (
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

      {/* ── Editorial Lookbook ── */}
      <section style={{ background: 'var(--charcoal)', padding: 0 }}>
        <div className="editorial-block reveal">
          <div className="editorial-img">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
              alt="Women Lookbook"
            />
          </div>
          <div className="editorial-text">
            <span className="section-label">Lookbook SS 2026</span>
            <h2 className="section-title" style={{ color: 'var(--ivory)' }}>
              The Art of<br /><em>Effortless</em>
            </h2>
            <div className="divider-gold" />
            <p>
              Our spring collection captures the tension between structure and softness —
              tailored forms that breathe, fabrics that move with intention.
            </p>
            <Link to="/women" className="btn-aura light">
              <span>Discover Women's</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        </div>

        <div className="editorial-block reverse reveal">
          <div className="editorial-img">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80"
              alt="Men Lookbook"
            />
          </div>
          <div className="editorial-text" style={{ background: 'var(--charcoal-2)' }}>
            <span className="section-label">Men's Lookbook</span>
            <h2 className="section-title" style={{ color: 'var(--ivory)' }}>
              Quiet<br /><em>Confidence</em>
            </h2>
            <div className="divider-gold" />
            <p>
              Refined silhouettes for the modern man. Clean lines, premium materials,
              thoughtful details. No statement — just substance.
            </p>
            <Link to="/men" className="btn-aura light">
              <span>Discover Men's</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
