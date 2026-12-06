import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Link from './Link';

const PHONE_PRIMARY = '+91 9061 259 745';
const PHONE_PRIMARY_TEL = '+919061259745';

export default function Navbar({ currentPath = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: 'LED Vans', to: '/mobile-led-vans' },
    { label: 'LED Walls', to: '/led-walls-kozhikode' },
    { label: 'Videos', to: '/#videos' },
    { label: 'Work', to: '/#work' },
    { label: 'Locations', to: '/#coverage' },
  ];

  return (
    <header className="site-header">
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '4.25rem',
        }}
      >
        {/* MIDWALK Wordmark */}
        <Link to="/" style={{ display: 'inline-flex', flexDirection: 'column' }}>
          <span
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '1.45rem',
              letterSpacing: '0.03em',
              color: 'var(--ink)',
              lineHeight: 1,
            }}
          >
            <span style={{ fontWeight: 800, color: 'var(--btn-navy)' }}>MID</span>
            <span style={{ fontWeight: 500, color: 'var(--ink)' }}>WALK</span>
          </span>
          <span
            style={{
              fontSize: '0.55rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: 'var(--ink-muted)',
              marginTop: '0.2rem',
              textTransform: 'uppercase',
            }}
          >
            Take Your Brand For A Ride
          </span>
        </Link>

        {/* Clean Desktop Navigation */}
        <nav className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          {navLinks.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={isActive ? 'nav-link nav-link-active' : 'nav-link'}
                style={isActive ? { fontWeight: 600 } : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Direct Phone + Contact Button */}
        <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
          <a
            href={`tel:${PHONE_PRIMARY_TEL}`}
            style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--ink)' }}
          >
            {PHONE_PRIMARY}
          </a>
          <a
            href="#contact"
            className="btn btn-primary"
            style={{ minHeight: '38px', padding: '0.5rem 1.05rem', fontSize: '0.86rem' }}
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Call + Menu */}
        <div className="mobile-only" style={{ alignItems: 'center', gap: '0.45rem' }}>
          <a
            href={`tel:${PHONE_PRIMARY_TEL}`}
            aria-label={`Call ${PHONE_PRIMARY}`}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius)',
              background: 'var(--btn-navy)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Phone size={17} />
          </a>
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            style={{
              width: '38px',
              height: '38px',
              background: '#ffffff',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius)',
              color: 'var(--ink)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1010,
            background: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
            padding: '1.1rem 1.25rem 1.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '3rem', flexShrink: 0 }}>
            <span style={{ fontFamily: 'var(--font-head)', fontSize: '1.35rem', letterSpacing: '0.03em' }}>
              <span style={{ fontWeight: 800, color: 'var(--btn-navy)' }}>MID</span>
              <span style={{ fontWeight: 500, color: 'var(--ink)' }}>WALK</span>
            </span>
            <button
              onClick={closeMenu}
              aria-label="Close menu"
              style={{
                width: '38px',
                height: '38px',
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ink)',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', marginTop: '0.9rem' }}>
            {[
              ['Home', '/'],
              ['Mobile LED Vans', '/mobile-led-vans'],
              ['LED Walls (Kozhikode)', '/led-walls-kozhikode'],
              ['Roadshow Vans', '/roadshow-vans'],
              ['Kerala', '/kerala'],
              ['Karnataka', '/karnataka'],
              ['Tamil Nadu', '/tamil-nadu'],
              ['Videos & Reels', '/#videos'],
              ['Recent Work', '/#work'],
            ].map(([label, to]) => (
              <Link
                key={to}
                to={to}
                onClick={closeMenu}
                style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: currentPath === to ? 'var(--sky)' : 'var(--ink)',
                  padding: '0.8rem 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.65rem', paddingTop: '1.25rem' }}>
            <a href={`tel:${PHONE_PRIMARY_TEL}`} className="btn btn-primary" style={{ width: '100%' }}>
              <Phone size={15} /> Call {PHONE_PRIMARY}
            </a>
            <a href="#contact" onClick={closeMenu} className="btn btn-secondary" style={{ width: '100%' }}>
              Contact Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
