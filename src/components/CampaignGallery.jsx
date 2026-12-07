import { useState, useEffect, useRef } from 'react';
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
  const dialogRef = useRef(null);

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    document.body.style.overflow = '';
    setLightbox(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (lightbox) {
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
  }, [lightbox]);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Recent work</h2>
            <p className="section-subtitle">
              Campaign photos from @midwalk_advertising. Tap any image to view full size.
            </p>
          </div>

          <a
            href="https://www.instagram.com/midwalk_advertising/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary section-cta-btn"
          >
            More on Instagram <ArrowUpRight size={14} aria-hidden="true" />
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

              <div className="masonry-caption-row">
                <h3 className="masonry-caption-title">{post.caption}</h3>
                <a
                  href={post.postUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${post.caption} on Instagram`}
                  className="masonry-ig-btn"
                >
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-label={lightbox ? lightbox.caption : 'Campaign photo preview'}
        onClose={() => setLightbox(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
      >
        {lightbox && (
          <div className="lightbox-card">
            <div style={{ position: 'relative', background: 'var(--navy-deep)' }}>
              <img
                src={lightbox.image}
                alt={lightbox.caption}
                className="lightbox-img"
              />
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo"
                className="lightbox-close-btn"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox-footer">
              <strong style={{ fontFamily: 'var(--font-head)', fontSize: '0.96rem', color: '#ffffff' }}>
                {lightbox.caption}
              </strong>
              <a
                href={lightbox.postUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-hero-primary"
                style={{ minBlockSize: '40px', padding: '0.45rem 0.95rem', fontSize: '0.84rem' }}
              >
                Open on Instagram <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
