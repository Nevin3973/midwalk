import { useState } from 'react';
import { Phone } from 'lucide-react';
import Link from './Link';
import WhatsAppIcon from './WhatsAppIcon';

const PHONE_PRIMARY = '+91 9061 259 745';
const PHONE_PRIMARY_TEL = '+919061259745';
const INSTAGRAM_URL = 'https://www.instagram.com/midwalk_advertising/';
const WHATSAPP_URL = 'https://wa.me/919061259745';

function InstagramIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    format: 'Mobile LED Advertising Van',
    notes: '',
  });

  const buildMessage = () => {
    const lines = [
      'Hi Midwalk, I would like to enquire about an outdoor advertising campaign.',
      form.name ? `Name / Business: ${form.name}` : '',
      form.phone ? `Contact: ${form.phone}` : '',
      form.city ? `Location: ${form.city}` : '',
      `Format: ${form.format}`,
      form.notes ? `Details: ${form.notes}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
                Book a van or LED wall
              </h2>
              <p style={{ color: 'var(--ink-body)', fontSize: '0.95rem', lineHeight: 1.62, marginBottom: '1.5rem', maxWidth: '440px' }}>
                Call directly or message us on WhatsApp with your dates and target cities to check
                availability.
              </p>

              <div style={{ paddingTop: '1.15rem', borderTop: '1px solid var(--border-strong)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: '0.15rem' }}>
                    Call or WhatsApp
                  </div>
                  <a
                    href={`tel:${PHONE_PRIMARY_TEL}`}
                    style={{
                      fontFamily: 'var(--font-head)',
                      fontWeight: 800,
                      color: 'var(--btn-navy)',
                      fontSize: 'clamp(1.3rem, 1.05rem + 1.4vw, 1.55rem)',
                      letterSpacing: '-0.015em',
                    }}
                  >
                    {PHONE_PRIMARY}
                  </a>
                </div>

                <div style={{ fontSize: '0.9rem', color: 'var(--ink-body)', lineHeight: 1.6 }}>
                  <strong style={{ color: 'var(--ink)' }}>Fixed LED Walls:</strong> SM Street &amp; Nadakkavu, Kozhikode
                  <br />
                  <strong style={{ color: 'var(--ink)' }}>Mobile Vans:</strong> Kerala · Karnataka · Tamil Nadu
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', paddingTop: '0.25rem' }}>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Midwalk on Instagram"
                    title="Instagram (@midwalk_advertising)"
                    className="social-btn"
                  >
                    <InstagramIcon size={17} />
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Midwalk on WhatsApp"
                    title="WhatsApp"
                    className="social-btn social-btn-wa"
                  >
                    <WhatsAppIcon size={17} color="currentColor" />
                  </a>
                  <a
                    href={`tel:${PHONE_PRIMARY_TEL}`}
                    aria-label="Call Midwalk"
                    title="Call"
                    className="social-btn"
                  >
                    <Phone size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleWhatsAppSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="form-two-col">
                <div>
                  <label htmlFor="enq-name" className="field-label">Name / business *</label>
                  <input
                    id="enq-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your name or company"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="enq-phone" className="field-label">Phone number *</label>
                  <input
                    id="enq-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    required
                    placeholder="+91"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="form-two-col">
                <div>
                  <label htmlFor="enq-city" className="field-label">City / district</label>
                  <input
                    id="enq-city"
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="e.g. Kozhikode, Kochi, Bengaluru"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="field-input"
                  />
                </div>
                <div>
                  <label htmlFor="enq-format" className="field-label">Service</label>
                  <select
                    id="enq-format"
                    name="format"
                    value={form.format}
                    onChange={(e) => setForm({ ...form, format: e.target.value })}
                    className="field-input"
                  >
                    <option value="Mobile LED Advertising Van">Mobile LED Van</option>
                    <option value="Fixed LED Wall — SM Street / Nadakkavu">LED Wall (SM Street / Nadakkavu)</option>
                    <option value="Custom-Wrapped Roadshow Van">Roadshow Van</option>
                    <option value="Event / Election Campaign">Event / Election Campaign</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enq-notes" className="field-label">Dates or notes</label>
                <textarea
                  id="enq-notes"
                  name="notes"
                  rows={3}
                  placeholder="Preferred dates, number of days, or route details..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="field-input"
                  style={{ resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ inlineSize: '100%', marginTop: '0.15rem' }}>
                <WhatsAppIcon size={16} color="#ffffff" /> Send enquiry on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer-inner">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <Link
                to="/"
                style={{
                  fontFamily: 'var(--font-head)',
                  letterSpacing: '0.03em',
                  color: '#ffffff',
                  fontSize: '1.3rem',
                  display: 'inline-block',
                  marginBottom: '0.35rem',
                }}
              >
                <span style={{ fontWeight: 800 }}>MID</span>
                <span style={{ fontWeight: 500, color: 'var(--sky-light)' }}>WALK</span>
              </Link>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-on-dark)', lineHeight: 1.55, marginBottom: '0.9rem' }}>
                Take Your Brand For A Ride. Mobile LED vans, roadshows &amp; fixed LED walls in Kozhikode.
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" className="social-btn-dark">
                  <InstagramIcon size={15} />
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="social-btn-dark">
                  <WhatsAppIcon size={15} color="currentColor" />
                </a>
                <a href={`tel:${PHONE_PRIMARY_TEL}`} aria-label="Call Midwalk" className="social-btn-dark">
                  <Phone size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <div className="footer-col-heading">Services</div>
              <ul className="footer-links-list">
                <li><Link to="/mobile-led-vans" className="footer-link">Mobile LED Vans</Link></li>
                <li><Link to="/led-walls-kozhikode" className="footer-link">LED Walls — Kozhikode</Link></li>
                <li><Link to="/roadshow-vans" className="footer-link">Roadshow &amp; Election Vans</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-col-heading">Locations</div>
              <ul className="footer-links-list">
                <li><Link to="/kerala" className="footer-link">Kerala</Link></li>
                <li><Link to="/karnataka" className="footer-link">Karnataka</Link></li>
                <li><Link to="/tamil-nadu" className="footer-link">Tamil Nadu</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-col-heading">Popular Cities</div>
              <ul className="footer-links-list">
                <li><Link to="/kozhikode" className="footer-link">Kozhikode</Link></li>
                <li><Link to="/kochi" className="footer-link">Kochi</Link></li>
                <li><Link to="/bengaluru" className="footer-link">Bengaluru</Link></li>
                <li><Link to="/coimbatore" className="footer-link">Coimbatore</Link></li>
              </ul>
            </div>

            <div>
              <div className="footer-col-heading">Contact</div>
              <ul className="footer-links-list">
                <li>
                  <a href={`tel:${PHONE_PRIMARY_TEL}`} className="footer-link" style={{ color: '#ffffff', fontWeight: 600 }}>
                    {PHONE_PRIMARY}
                  </a>
                </li>
                <li>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="footer-link">
                    @midwalk_advertising
                  </a>
                </li>
                <li style={{ fontSize: '0.8rem', color: 'var(--ink-dim-dark)' }}>
                  SM Street &amp; Nadakkavu, Kozhikode
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© {new Date().getFullYear()} Midwalk Advertising.</span>
            <span>Kozhikode · Kerala · Karnataka · Tamil Nadu</span>
          </div>
        </div>
      </footer>
    </>
  );
}
