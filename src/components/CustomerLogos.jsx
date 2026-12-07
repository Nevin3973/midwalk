import { ArrowUpRight } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/midwalk_advertising/';

const CLIENTS = [
  { name: 'Pizza Hut', logo: '/instagram/hl_pizzahut.jpg', url: 'https://www.instagram.com/reel/Df10h36oZ1V/' },
  { name: 'Toyota', logo: '/instagram/hl_toyota.jpg', url: INSTAGRAM_URL },
  { name: 'Kia Motors', logo: '/instagram/hl_kia.jpg', url: INSTAGRAM_URL },
  { name: 'ESAF Bank', logo: '/instagram/hl_esaf.jpg', url: INSTAGRAM_URL },
  { name: 'KLF 2026', logo: '/instagram/hl_klf.jpg', url: INSTAGRAM_URL },
  { name: 'HeadX Future 2.0', logo: '/instagram/hl_headx.jpg', url: 'https://www.instagram.com/p/DYBN9sakunw/' },
  { name: 'Haritham', logo: '/instagram/hl_haritham.jpg', url: INSTAGRAM_URL },
  { name: 'Shyam Metalics', logo: '/instagram/hl_shyam.jpg', url: INSTAGRAM_URL },
];

export default function CustomerLogos() {
  return (
    <section
      id="highlights"
      aria-label="Brands we have worked with"
      className="section"
      style={{ paddingTop: '2rem', paddingBottom: '2.25rem' }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '0.5rem 1.25rem',
            marginBottom: '1.4rem',
          }}
        >
          <h2 style={{ fontSize: 'clamp(1.3rem, 1.05rem + 1.2vw, 1.7rem)' }}>
            Brands we’ve worked with
          </h2>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-link"
          >
            @midwalk_advertising <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Smooth Infinite Client Logo Marquee (Pauses on Pointer Hover) */}
      <div className="marquee-viewport">
        <div className="marquee-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="marquee-group"
              aria-hidden={dupIndex === 1 ? 'true' : undefined}
            >
              {CLIENTS.map((client) => (
                <a
                  key={`${dupIndex}-${client.name}`}
                  href={client.url}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={dupIndex === 1 ? -1 : undefined}
                  className="marquee-item"
                >
                  <div className="logo-medallion">
                    <img src={client.logo} alt={dupIndex === 0 ? `${client.name} logo` : ''} loading="lazy" />
                  </div>
                  <span className="marquee-brand-name">{client.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
