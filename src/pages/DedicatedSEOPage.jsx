import { Phone, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { useSEO } from '../routerUtils';
import Link from '../components/Link';
import WhatsAppIcon from '../components/WhatsAppIcon';
import InteractiveVan3D from '../components/InteractiveVan3D';

export default function DedicatedSEOPage({ page }) {
  useSEO({
    title: page.seoTitle,
    description: page.seoDescription,
    path: page.path,
  });

  const waHref = `https://wa.me/919061259745?text=${encodeURIComponent(
    `Hi Midwalk, I would like to enquire about ${page.defaultFormat} in ${page.defaultCity}.`
  )}`;

  return (
    <>
      <section className="hero-canvas">
        <div className="container">
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.8rem',
              color: 'var(--ink-dim-dark)',
              marginBottom: '1.15rem',
            }}
          >
            <Link to="/" className="footer-link" style={{ fontWeight: 500 }}>
              Home
            </Link>
            {page.parentCrumb && (
              <>
                <ChevronRight size={13} />
                <Link to={page.parentCrumb.to} className="footer-link" style={{ fontWeight: 500 }}>
                  {page.parentCrumb.label}
                </Link>
              </>
            )}
            <ChevronRight size={13} />
            <span style={{ color: '#ffffff', fontWeight: 600 }}>{page.breadcrumb}</span>
          </nav>

          <div className="hero-layout">
            <div>
              <p
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  color: 'var(--sky-light)',
                  marginBottom: '0.5rem',
                }}
              >
                {page.eyebrow}
              </p>
              <h1
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: '0.85rem',
                  color: '#ffffff',
                }}
              >
                {page.h1}
              </h1>
              <p
                style={{
                  fontSize: '0.98rem',
                  color: 'var(--ink-on-dark)',
                  lineHeight: 1.62,
                  marginBottom: '1.35rem',
                  maxWidth: '520px',
                }}
              >
                {page.intro}
              </p>

              <div className="hero-cta-row">
                <a href="tel:+919061259745" className="btn btn-hero-primary">
                  <Phone size={15} /> Call +91 9061 259 745
                </a>
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-dark-outline">
                  <WhatsAppIcon size={15} color="#4ade80" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="seo-hero-media">
              <img src={page.heroImage} alt={page.heroAlt} />
            </div>
          </div>
        </div>
      </section>

      {page.path === '/mobile-led-vans' && <InteractiveVan3D />}

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '640px', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>{page.pointsTitle}</h2>
          </div>

          <div className="two-col" style={{ gap: '1.75rem 2.75rem' }}>
            {page.points.map((pt) => (
              <div
                key={pt.title}
                style={{
                  borderTop: '1px solid var(--border-strong)',
                  paddingTop: '1rem',
                }}
              >
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  {pt.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-body)', lineHeight: 1.6 }}>
                  {pt.body}
                </p>
              </div>
            ))}
          </div>

          {page.districtsList && (
            <div style={{ marginTop: '2.25rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.85rem' }}>
                Cities we cover in {page.breadcrumb}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem 1.25rem' }}>
                {page.districtsList.map((d) => (
                  <Link key={d.slug} to={d.slug} className="city-link">
                    {d.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section-navy">
        <div className="container">
          <div style={{ maxWidth: '600px', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
              Recent campaigns
            </h2>
          </div>

          <div className="seo-photo-grid">
            {page.photos.map((photo) => (
              <article key={photo.title} style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="seo-photo-frame">
                  <img src={photo.image} alt={photo.title} loading="lazy" />
                </div>
                <div style={{ paddingTop: '0.65rem', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                  <h3 style={{ fontSize: '0.96rem', fontWeight: 600, color: '#ffffff' }}>{photo.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-on-dark)', lineHeight: 1.5 }}>
                    {photo.caption}
                  </p>
                  <a
                    href={photo.postUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link"
                    style={{
                      marginTop: '0.2rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: 'var(--sky-light)',
                      alignSelf: 'flex-start',
                    }}
                  >
                    View on Instagram <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: '2.25rem' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.85rem' }}>
            Other services &amp; locations
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem 1.25rem' }}>
            <Link to="/" className="city-link">
              Home
            </Link>
            {page.related.map((rel) => (
              <Link key={rel.to} to={rel.to} className="city-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                {rel.label} <ArrowRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
