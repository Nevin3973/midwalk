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

function ServiceMediaStage({ service, className = 'service-stage' }) {
  return (
    <div className={className}>
      <div className={service.mediaType === 'diptych' ? 'stage-diptych' : undefined}>
        {service.photos.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="stage-photo"
          />
        ))}
      </div>
      <p className="stage-caption">{service.caption}</p>
    </div>
  );
}

export default function Services() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const current = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  const handleSelect = (id, rowEl) => {
    if (id === activeId) return;
    const isNarrow = typeof window !== 'undefined' && window.innerWidth <= 960;
    const prevTop = isNarrow && rowEl ? rowEl.getBoundingClientRect().top : null;

    setActiveId(id);

    if (prevTop !== null && rowEl) {
      window.requestAnimationFrame(() => {
        const nextTop = rowEl.getBoundingClientRect().top;
        if (nextTop < 80) {
          window.scrollBy({
            top: nextTop - Math.max(84, prevTop),
            behavior: 'instant',
          });
        }
      });
    }
  };

  return (
    <section id="services" className="section section-neutral">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Our services</h2>
            <p className="section-subtitle">
              Your brand deserves some fresh air — select a format to preview real deployments.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary section-cta-btn">
            Check availability
          </a>
        </div>

        <div className="services-split">
          {/* Left: Clean Selectable Editorial List */}
          <div className="service-list">
            {SERVICES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <article
                  key={item.id}
                  onClick={(e) => handleSelect(item.id, e.currentTarget)}
                  className={isActive ? 'service-row service-row-active' : 'service-row'}
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect(item.id, e.currentTarget.closest('.service-row'));
                    }}
                    className="service-row-trigger"
                  >
                    <div className="service-row-head">
                      <h3 className={isActive ? 'service-row-title service-row-title-active' : 'service-row-title'}>
                        {item.title}
                      </h3>
                      <span className="service-area-badge">{item.area}</span>
                    </div>

                    <p className="service-summary">{item.summary}</p>
                  </button>

                  <Link
                    to={item.to}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-link service-cta-link"
                  >
                    {item.cta} <ArrowRight size={13} aria-hidden="true" />
                  </Link>

                  {isActive && (
                    <ServiceMediaStage
                      service={item}
                      className="service-stage service-stage-mobile"
                    />
                  )}
                </article>
              );
            })}
          </div>

          {/* Right: Uncropped Real Photography Stage (Desktop Split View) */}
          <ServiceMediaStage
            service={current}
            className="service-stage service-stage-desktop"
          />
        </div>
      </div>
    </section>
  );
}
