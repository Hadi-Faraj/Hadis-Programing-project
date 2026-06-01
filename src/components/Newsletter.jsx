import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <section className="newsletter-section">
      <div className="container-aura" style={{ position: 'relative', zIndex: 1 }}>
        <div className="reveal text-center">
          <span className="section-label d-block text-center">Join the Inner Circle</span>
          <h2 className="section-title light mb-2">
            Stay Ahead of the <em>Season</em>
          </h2>
          <p
            style={{
              color: 'var(--mid-grey)',
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
              maxWidth: '460px',
              margin: '0 auto 40px',
            }}
          >
            Early access to new collections, member-only discounts, and curated style notes.
          </p>
        </div>
        <div className="reveal reveal-d1">
          {sent ? (
            <p
              style={{
                color: 'var(--gold-light)',
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                textAlign: 'center',
              }}
            >
              Welcome to AURA. <em>Thank you.</em>
            </p>
          ) : (
            <form className="newsletter-form mx-auto" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
          <p className="newsletter-note">
            <i className="bi bi-shield-check me-1"></i>No spam, ever. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
