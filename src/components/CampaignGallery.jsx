import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const CAMPAIGNS = [
  {
    image: '/instagram/sm_street_cover.jpg',
    caption: 'SM Street LED Wall, Kozhikode',
    postUrl: 'https://www.instagram.com/p/DcxeGzkEWR_/',
  },
  {
    image: '/instagram/hilite_award.jpg',
    caption: 'HeadX Future 2.0 — HiLITE Group',
    postUrl: 'https://www.instagram.com/p/DYJnKfXEpcx/',
  },
  {
    image: '/instagram/van_headx_full.jpg',
    caption: 'Mobile LED Advertising Van',
    postUrl: 'https://www.instagram.com/p/DYBN9sakunw/',
  },
  {
    image: '/instagram/vibrance_roadshow.jpg',
    caption: 'Vibrance Salon — Koyilandi',
    postUrl: 'https://www.instagram.com/p/DYtvPT6RfMP/',
  },
  {
    image: '/instagram/tiara_van.jpg',
    caption: 'Tiara by MPS',
    postUrl: 'https://www.instagram.com/p/DaCib_mxg-U/',
  },
  {
    image: '/instagram/van_event_2.jpg',
    caption: 'HeadX Future 2.0 — Kozhikode',
    postUrl: 'https://www.instagram.com/p/DYBN9sakunw/',
  },
  {
    image: '/instagram/pizzahut_ep1.jpg',
    caption: 'Pizza Hut — Kottayam Roadshow',
    postUrl: 'https://www.instagram.com/reel/Df10h36oZ1V/',
  },
  {
    image: '/instagram/van_event_1.jpg',
    caption: 'Evening Event LED Van',
    postUrl: 'https://www.instagram.com/midwalk_advertising/',
  },
];

export default function CampaignGallery() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox]);

  return (
    <section id="work" className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '0.75rem 1.5rem',
            marginBottom: '1.65rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.05rem)', marginBottom: '0.25rem' }}>
              Recent work
            </h2>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-body)' }}>
              Campaign photos from @midwalk_advertising. Click any image to view full size.
            </p>
          </div>

          <a
            href="https://www.instagram.com/midwalk_advertising/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            style={{ minHeight: '38px', padding: '0.48rem 1rem', fontSize: '0.84rem' }}
          >
            More on Instagram <ArrowUpRight size={14} />
          </a>
        </div>

        {/* True Natural-Aspect-Ratio Masonry — Zero Cropping */}
        <div className="masonry-wall">
          {CAMPAIGNS.map((post) => (
            <article key={post.caption} className="masonry-item">
              <button
                type="button"
                onClick={() => setLightbox(post)}
                className="masonry-btn"
                aria-label={`View full photo: ${post.caption}`}
              >
                <img src={post.image} alt={post.caption} loading="lazy" />
              </button>

              <div
                style={{
                  paddingTop: '0.5rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <h3 style={{ fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.32, color: 'var(--ink)' }}>
                  {post.caption}
                </h3>
                <a
                  href={post.postUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${post.caption} on Instagram`}
                  style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0, padding: '0.1rem', color: 'var(--btn-navy)' }}
                >
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            background: 'rgba(6, 15, 30, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.85rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '820px',
              width: '100%',
              background: 'var(--navy-card)',
              border: '1px solid var(--border-dark)',
              borderRadius: 'var(--radius)',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', background: 'var(--navy-deep)' }}>
              <img
                src={lightbox.image}
                alt={lightbox.caption}
                style={{
                  width: '100%',
                  maxHeight: '76dvh',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo"
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-dark)',
                  background: 'rgba(10, 26, 51, 0.88)',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                padding: '0.85rem 1.15rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <strong style={{ fontFamily: 'var(--font-head)', fontSize: '0.96rem', color: '#ffffff' }}>
                {lightbox.caption}
              </strong>
              <a
                href={lightbox.postUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-hero-primary"
                style={{ minHeight: '36px', padding: '0.45rem 0.95rem', fontSize: '0.83rem' }}
              >
                Open on Instagram <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
