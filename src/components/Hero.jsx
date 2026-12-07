import { Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import InteractiveVan3D from './InteractiveVan3D';

export default function Hero() {
  return (
    <section className="hero-canvas">
      <div className="container">
        <div className="hero-layout">
          <div>
            <p
              style={{
                fontSize: '0.86rem',
                fontWeight: 500,
                color: 'var(--sky-light)',
                marginBottom: '0.65rem',
              }}
            >
              Kozhikode · Kerala · Karnataka · Tamil Nadu
            </p>

            <h1
              style={{
                fontSize: 'clamp(1.85rem, 1.25rem + 3vw, 3.25rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                color: '#ffffff',
                marginBottom: '1rem',
              }}
            >
              Take your brand for a ride.
            </h1>

            <p
              style={{
                fontSize: '1rem',
                color: 'var(--ink-on-dark)',
                lineHeight: 1.65,
                marginBottom: '1.5rem',
              }}
            >
              Mobile LED advertising vans and custom roadshow vehicles across Kerala, Karnataka, and
              Tamil Nadu — alongside prime fixed outdoor LED walls at SM Street and Nadakkavu in
              Kozhikode.
            </p>

            <div className="hero-cta-row">
              <a href="tel:+919061259745" className="btn btn-hero-primary">
                <Phone size={15} aria-hidden="true" />
                Call +91 9061 259 745
              </a>
              <a
                href="https://wa.me/919061259745?text=Hi%20Midwalk,%20I%20would%20like%20to%20enquire%20about%20outdoor%20advertising."
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark-outline"
              >
                <WhatsAppIcon size={15} color="#4ade80" />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <InteractiveVan3D embedded dark />
          </div>
        </div>
      </div>
    </section>
  );
}
