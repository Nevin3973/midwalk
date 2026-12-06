import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from './Link';

const SERVICES = [
  {
    id: 'led-vans',
    title: 'Mobile LED Advertising Vans',
    area: 'Kerala · Karnataka · Tamil Nadu',
    summary:
      'Daylight-ready compact outdoor LED display vans built to carry video commercials and brand posters through busy commercial streets, town junctions, and launch venues.',
    to: '/mobile-led-vans',
    cta: 'More about mobile LED vans',
    mediaType: 'single',
    photos: [
      {
        src: '/instagram/van_headx_full.jpg',
        alt: 'Midwalk mobile LED advertising van showing bright outdoor display',
      },
    ],
    caption: 'Compact city-ready mobile LED van with elevated outdoor screen and lower side branding.',
  },
  {
    id: 'led-walls',
    title: 'Fixed LED Walls — SM Street & Nadakkavu',
    area: 'Kozhikode',
    summary:
      'Permanent outdoor digital screens at two of Kozhikode’s busiest shopping and transit corridors — SM Street (Mittayi Theruvu) and Nadakkavu — for continuous everyday visibility.',
    to: '/led-walls-kozhikode',
    cta: 'More about Kozhikode LED walls',
    mediaType: 'diptych',
    photos: [
      {
        src: '/instagram/sm_street_wall.jpg',
        alt: 'Midwalk fixed LED wall above SM Street in Kozhikode',
      },
      {
        src: '/instagram/calicut_screens.jpg',
        alt: 'Midwalk Calicut fixed LED wall and mobile LED advertising van',
      },
    ],
    caption: 'SM Street (Mittayi Theruvu) and Nadakkavu fixed outdoor digital screens in Kozhikode.',
  },
  {
    id: 'roadshows',
    title: 'Custom-Wrapped Roadshow Vans',
    area: 'Multi-Day & Multi-Week Campaigns',
    summary:
      'Full-body branded promotional vehicles built for sustained brand activations — including our month-long Pizza Hut roadshow in Kottayam and 3-day grand opening drives.',
    to: '/roadshow-vans',
    cta: 'More about roadshow vans',
    mediaType: 'diptych',
    photos: [
      {
        src: '/instagram/pizzahut_van.jpg',
        alt: 'Pizza Hut custom-wrapped promotional roadshow van in Kottayam',
      },
      {
        src: '/instagram/vibrance_roadshow.jpg',
        alt: 'Vibrance Salon 3-day grand opening roadshow van in Koyilandi',
      },
    ],
    caption: 'Pizza Hut month-long Kottayam roadshow and Vibrance Salon Koyilandi launch vehicle.',
  },
  {
    id: 'events',
    title: 'Events, Festivals & Election Campaigns',
    area: 'On-Site & State-Level',
    summary:
      'Dedicated mobile LED vans and campaign vehicles supporting business summits like HeadX Future 2.0, cultural festivals like KLF 2026, inaugurations, and state-level election campaigns.',
    to: '/roadshow-vans',
    cta: 'More about event & election campaigns',
    mediaType: 'single',
    photos: [
      {
        src: '/instagram/hilite_award.jpg',
        alt: 'Midwalk Ads recognized as official sponsor at HeadX Future 2.0 with HiLITE Group',
      },
    ],
    caption: 'Official sponsor and on-site outdoor LED partner for HeadX Future 2.0 and major regional events.',
  },
];

export default function Services() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const current = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <section id="services" className="section section-neutral">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: '0.75rem 1.5rem',
            marginBottom: '1.75rem',
          }}
        >
          <div>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.05rem)', marginBottom: '0.3rem' }}>
              Our services
            </h2>
            <p style={{ color: 'var(--ink-body)', fontSize: '0.94rem' }}>
              Your brand deserves some fresh air — select a format to preview real deployments.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary" style={{ minHeight: '40px', padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}>
            Check availability
          </a>
        </div>

        <div className="services-split">
          {/* Left: Clean Selectable Editorial List (Zero 2x2 SaaS Cards) */}
          <div className="service-list" role="tablist" aria-label="Midwalk advertising services">
            {SERVICES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <div
                  key={item.id}
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(item.id);
                    }
                  }}
                  className={isActive ? 'service-row service-row-active' : 'service-row'}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: isActive ? 'var(--btn-navy)' : 'var(--ink)' }}>
                      {item.title}
                    </h3>
                    <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>
                      {item.area}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-body)', lineHeight: 1.58, marginBottom: '0.55rem' }}>
                    {item.summary}
                  </p>

                  <Link
                    to={item.to}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-link"
                    style={{ fontSize: '0.84rem' }}
                  >
                    {item.cta} <ArrowRight size={13} />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right: Uncropped Real Photography Stage (Natural Proportions, Zero Cropping!) */}
          <div className="service-stage">
            <div className={current.mediaType === 'diptych' ? 'stage-diptych' : undefined}>
              {current.photos.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className="stage-photo"
                />
              ))}
            </div>
            <p
              style={{
                fontSize: '0.83rem',
                color: 'var(--ink-on-dark)',
                marginTop: '0.75rem',
                lineHeight: 1.5,
              }}
            >
              {current.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
