import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const INFO_ITEMS = [
  {
    icon: 'bi-geo-alt',
    label: 'Visit Our Studio',
    text: 'South-Tyre-Main Road\nLebanon',
  },
  {
    icon: 'bi-envelope',
    label: 'Direct Email',
    text: 'aurafashion2026@gmail.com',
    href: 'mailto:aurafashion2026@gmail.com',
  },
  {
    icon: 'bi-telephone',
    label: 'Concierge Line',
    text: '+961 70 969 765',
  },
  {
    icon: 'bi-clock',
    label: 'Operating Hours',
    text: 'Mon–Sat: 9am–8pm\nClosed on Sundays',
  },
];

const SOCIAL_LINKS = [
  { icon: 'bi-instagram', href: 'https://www.instagram.com/aura_fashion2025', label: 'Instagram' },
  { icon: 'bi-facebook', href: 'https://www.facebook.com/profile.php?id=61560833097061', label: 'Facebook' },
  { icon: 'bi-tiktok', href: 'https://www.tiktok.com/@aura.fashion897', label: 'TikTok' },
];

export default function Contact() {
  useReveal();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSent(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div style={{ background: 'var(--charcoal)', paddingBottom: '80px' }}>

      {/* ── Page Header ── */}
      <div
        style={{
          background: 'var(--charcoal-2)',
          padding: '80px 0 60px',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <span
          className="section-label d-block text-center"
          style={{ marginTop: 0 }}
        >
          Concierge Service
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem,6vw,5rem)',
            fontWeight: 300,
            color: 'var(--ivory)',
            lineHeight: 1,
          }}
        >
          Get in{' '}
          <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Touch</em>
        </h1>
      </div>

      <div className="container-aura" style={{ paddingTop: '60px' }}>
        <div className="row g-5">

          {/* ── Info Card ── */}
          <div className="col-lg-5 reveal">
            <div
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '40px',
              }}
            >
              {INFO_ITEMS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    marginBottom: '32px',
                  }}
                >
                  <i
                    className={`bi ${item.icon}`}
                    style={{ color: 'var(--gold)', fontSize: '1.3rem', marginTop: '3px', flexShrink: 0 }}
                  ></i>
                  <div>
                    <h6
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.65rem',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: 'var(--mid-grey)',
                        marginBottom: '6px',
                      }}
                    >
                      {item.label}
                    </h6>
                    {item.href ? (
                      <a
                        href={item.href}
                        style={{
                          color: 'var(--light-grey)',
                          fontSize: '0.9rem',
                          lineHeight: '1.6',
                          textDecoration: 'none',
                          transition: 'var(--transition)',
                        }}
                      >
                        {item.text}
                      </a>
                    ) : (
                      <p
                        style={{
                          color: 'var(--light-grey)',
                          fontSize: '0.9rem',
                          lineHeight: '1.6',
                          margin: 0,
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {item.text}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* Socials */}
              <div
                style={{
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <h6
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: 'var(--mid-grey)',
                    marginBottom: '16px',
                  }}
                >
                  Follow Our Story
                </h6>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.icon}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      style={{
                        width: '38px',
                        height: '38px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.85rem',
                        color: 'var(--mid-grey)',
                        transition: 'var(--transition)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--gold)';
                        e.currentTarget.style.color = 'var(--gold)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                        e.currentTarget.style.color = 'var(--mid-grey)';
                      }}
                    >
                      <i className={`bi ${s.icon}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Contact Form ── */}
          <div className="col-lg-7 reveal reveal-d1">
            <div
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '40px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--ivory)',
                  fontSize: '1.8rem',
                  marginBottom: '8px',
                }}
              >
                Send a Message
              </h3>
              <p
                style={{
                  color: 'var(--mid-grey)',
                  fontSize: '0.85rem',
                  marginBottom: '32px',
                }}
              >
                Whether it is a sizing question or a wholesale inquiry, our team is here to assist.
              </p>

              {sent ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <i
                    className="bi bi-check-circle"
                    style={{
                      color: 'var(--gold)',
                      fontSize: '3rem',
                      display: 'block',
                      marginBottom: '16px',
                    }}
                  ></i>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--ivory)',
                      marginBottom: '8px',
                    }}
                  >
                    Message Sent
                  </h3>
                  <p style={{ color: 'var(--mid-grey)', fontSize: '0.85rem' }}>
                    Our concierge will reach out to you shortly.
                  </p>
                  <button
                    className="btn-aura light"
                    style={{ marginTop: '24px' }}
                    onClick={() => setSent(false)}
                  >
                    <span>Send Another</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label-aura">Your Name *</label>
                      <input
                        className="form-input-aura"
                        type="text"
                        name="name"
                        placeholder="Full name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label-aura">Email Address *</label>
                      <input
                        className="form-input-aura"
                        type="email"
                        name="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label-aura">Subject (Optional)</label>
                      <input
                        className="form-input-aura"
                        type="text"
                        name="subject"
                        placeholder="How can we help?"
                        value={form.subject}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label-aura">Message *</label>
                      <textarea
                        className="form-input-aura"
                        name="message"
                        rows="6"
                        placeholder="Tell us more..."
                        value={form.message}
                        onChange={handleChange}
                        required
                        style={{ resize: 'vertical', minHeight: '140px' }}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn-aura mt-3 w-100"
                    style={{ justifyContent: 'center' }}
                  >
                    <span>Send Message</span>
                    <i className="bi bi-send"></i>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* ── Map Placeholder ── */}
        <div className="reveal" style={{ marginTop: '80px' }}>
          <div
            style={{
              background: 'var(--charcoal-2)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '60px',
              textAlign: 'center',
            }}
          >
            <i
              className="bi bi-geo-alt"
              style={{ color: 'var(--gold)', fontSize: '2.5rem', display: 'block', marginBottom: '16px' }}
            ></i>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--ivory)',
                fontSize: '1.8rem',
                marginBottom: '8px',
              }}
            >
              Find Us
            </h3>
            <p style={{ color: 'var(--mid-grey)', fontSize: '0.9rem', marginBottom: '24px' }}>
              South-Tyre-Main Road, Lebanon
            </p>
            <a
              href="https://maps.google.com/?q=Tyre,Lebanon"
              target="_blank"
              rel="noreferrer"
              className="btn-aura gold"
            >
              <span>Open in Maps</span>
              <i className="bi bi-box-arrow-up-right"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
