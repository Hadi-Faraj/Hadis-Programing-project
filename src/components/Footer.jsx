import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const shopLinks = [
    { label: "New Arrivals", path: "/" },
    { label: "Men's", path: "/men" },
    { label: "Women's", path: "/women" },
    { label: "Accessories", path: "/accessories" },
    { label: "Sale", path: "/sale" },
  ];

  const helpLinks = [
    { label: "Size Guide", path: "/contact" },
    { label: "Shipping Info", path: "/contact" },
    { label: "Returns", path: "/contact" },
    { label: "Track Order", path: "/contact" },
    { label: "Contact Us", path: "/contact" },
    { label: "FAQs", path: "/contact" },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="row g-5">
          {/* Brand Column */}
          <div className="col-12 col-md-6 col-lg-4 reveal">
            <div className="footer-brand">AUR<span>A</span></div>
            <p className="footer-tagline">Dressed with intention.</p>
            <p
              style={{
                fontSize: '0.85rem',
                color: 'var(--mid-grey)',
                lineHeight: '1.8',
                maxWidth: '280px',
                marginBottom: '28px',
              }}
            >
              Aura Fashion crafts refined clothing for those who believe style is a
              form of self-expression — never excess.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/aura_fashion2025"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://www.tiktok.com/@aura.fashion897"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
              >
                <i className="bi bi-tiktok"></i>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61560833097061"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="col-6 col-lg-2 reveal reveal-d1">
            <p className="footer-heading">Shop</p>
            <ul className="footer-links">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Column */}
          <div className="col-6 col-lg-2 reveal reveal-d2">
            <p className="footer-heading">Help</p>
            <ul className="footer-links">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-12 col-lg-4 reveal reveal-d3">
            <p className="footer-heading">Get in Touch</p>
            <ul className="footer-links">
              <li className="d-flex align-items-start gap-2 mb-3">
                <i className="bi bi-geo-alt" style={{ color: 'var(--gold)', marginTop: '3px', flexShrink: 0 }}></i>
                <span>South-Tyre-Main Road, Lebanon</span>
              </li>
              <li className="d-flex align-items-center gap-2 mb-3">
                <i className="bi bi-envelope" style={{ color: 'var(--gold)' }}></i>
                <a href="mailto:aurafashion2026@gmail.com" style={{ color: 'var(--mid-grey)' }}>
                  aurafashion2026@gmail.com
                </a>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-telephone" style={{ color: 'var(--gold)' }}></i>
                <span>+961 70 969 765</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Aura Fashion. All rights reserved.</p>
          <p>
            <a href="#">Privacy Policy</a> &nbsp;·&nbsp; <a href="#">Terms of Use</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
