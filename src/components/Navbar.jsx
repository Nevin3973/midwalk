import { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Link from './Link';
import { navigate } from '../routerUtils';

const PHONE_PRIMARY = '+91 9061 259 745';
const PHONE_PRIMARY_TEL = '+919061259745';

export default function Navbar({ currentPath = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef(null);

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    document.body.style.overflow = '';
    setMenuOpen(false);
  }, []);

  const openMenu = () => {
    setMenuOpen(true);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (menuOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Automatically close the mobile drawer if the viewport widens to desktop layout
  useEffect(() => {
    if (!menuOpen) return undefined;
    const mq = window.matchMedia('(min-width: 961px)');
    const handleChange = (e) => {
      if (e.matches) closeMenu();
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [menuOpen, closeMenu]);

  const handleDrawerContact = (e) => {
    e.preventDefault();
    closeMenu();
    navigate('#contact');
  };

  const navLinks = [
    { label: 'LED Vans', to: '/mobile-led-vans' },
    { label: 'LED Walls', to: '/led-walls-kozhikode' },
    { label: 'Videos', to: '/#videos' },
    { label: 'Work', to: '/#work' },
    { label: 'Locations', to: '/#coverage' },
  ];

  const drawerLinks = [
    ['Home', '/'],
    ['Mobile LED Vans', '/mobile-led-vans'],
    ['LED Walls (Kozhikode)', '/led-walls-kozhikode'],
    ['Roadshow Vans', '/roadshow-vans'],
    ['Kerala', '/kerala'],
    ['Karnataka', '/karnataka'],
    ['Tamil Nadu', '/tamil-nadu'],
    ['Videos & Reels', '/#videos'],
    ['Recent Work', '/#work'],
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* MIDWALK Wordmark */}
        <Link to="/" className="brand-wordmark">
          <span className="brand-wordmark-title">
            <span style={{ fontWeight: 800, color: 'var(--btn-navy)' }}>MID</span>
            <span style={{ fontWeight: 500, color: 'var(--ink)' }}>WALK</span>
          </span>
          <span className="brand-wordmark-sub">Take Your Brand For A Ride</span>
        </Link>

        {/* Clean Desktop Navigation */}
        <nav className="header-nav desktop-only" aria-label="Primary">
          {navLinks.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={isActive ? 'nav-link nav-link-active' : 'nav-link'}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Direct Phone + Contact Button */}
        <div className="header-cta desktop-only">
          <a href={`tel:${PHONE_PRIMARY_TEL}`} className="header-phone">
            {PHONE_PRIMARY}
          </a>
          <a
            href="#contact"
            className="btn btn-primary"
            style={{ minBlockSize: '40px', padding: '0.5rem 1.05rem', fontSize: '0.86rem' }}
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Call + Menu */}
        <div className="header-mobile-actions mobile-only">
          <a
            href={`tel:${PHONE_PRIMARY_TEL}`}
            aria-label={`Call ${PHONE_PRIMARY}`}
            className="header-icon-btn header-icon-btn-primary"
          >
            <Phone size={18} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="header-icon-btn"
          >
            <Menu size={21} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native Top-Layer Modal Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        aria-label="Navigation menu"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMenu();
        }}
      >
        <div className="mobile-drawer-sheet">
          <div className="mobile-drawer-header">
            <span className="brand-wordmark-title" style={{ fontSize: '1.35rem' }}>
              <span style={{ fontWeight: 800, color: 'var(--btn-navy)' }}>MID</span>
              <span style={{ fontWeight: 500, color: 'var(--ink)' }}>WALK</span>
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="header-icon-btn"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
            {drawerLinks.map(([label, to]) => {
              const isActive = currentPath === to;
              return (
                <Link
                  key={to}
                  to={to}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                  className={isActive ? 'mobile-drawer-link mobile-drawer-link-active' : 'mobile-drawer-link'}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="mobile-drawer-footer">
            <a href={`tel:${PHONE_PRIMARY_TEL}`} className="btn btn-primary" style={{ inlineSize: '100%' }}>
              <Phone size={15} aria-hidden="true" /> Call {PHONE_PRIMARY}
            </a>
            <a href="#contact" onClick={handleDrawerContact} className="btn btn-secondary" style={{ inlineSize: '100%' }}>
              Contact Us
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
