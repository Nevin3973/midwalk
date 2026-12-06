import { useState } from 'react';
import { Play, ArrowUpRight, X } from 'lucide-react';
import { VIDEO_REELS, getInstagramEmbedUrl } from '../data/videoReels';

export default function VideoReels() {
  const [playingIds, setPlayingIds] = useState({});

  const startReel = (id) => {
    setPlayingIds((prev) => ({ ...prev, [id]: true }));
  };

  const stopReel = (id) => {
    setPlayingIds((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <section id="videos" className="section section-navy">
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
              See our displays in action
            </h2>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-on-dark)', maxWidth: '580px' }}>
              Watch our mobile LED vans, roadshows, and Kozhikode LED walls live on the street.
            </p>
          </div>

          <a
            href="https://www.instagram.com/midwalk_advertising/reels/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark-outline"
            style={{ minHeight: '38px', padding: '0.48rem 1rem', fontSize: '0.84rem' }}
          >
            More reels on Instagram <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Exact 9:16 Vertical Video / Instagram Reel Grid (Zero Cropping) */}
        <div className="reels-grid">
          {VIDEO_REELS.map((reel) => {
            const isPlaying = Boolean(playingIds[reel.id]);
            const embedUrl = getInstagramEmbedUrl(reel.instagramUrl);

            return (
              <article key={reel.id} className="reel-card">
                <div className="reel-stage">
                  {isPlaying ? (
                    <>
                      {reel.videoSrc ? (
                        <video
                          src={reel.videoSrc}
                          poster={reel.poster}
                          controls
                          autoPlay
                          playsInline
                          className="reel-video"
                        />
                      ) : embedUrl ? (
                        <iframe
                          src={embedUrl}
                          title={reel.title}
                          className="reel-iframe"
                          allow="autoplay; encrypted-media; fullscreen"
                          allowFullScreen
                          loading="lazy"
                        />
                      ) : null}

                      <button
                        type="button"
                        onClick={() => stopReel(reel.id)}
                        aria-label={`Close ${reel.title} player`}
                        className="reel-close-btn"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startReel(reel.id)}
                      className="reel-poster-btn"
                      aria-label={`Play video: ${reel.title}`}
                    >
                      <img src={reel.poster} alt={reel.title} loading="lazy" />
                      <span className="reel-scrim" aria-hidden="true" />
                      <span className="reel-format-tag">{reel.format}</span>
                      <span className="reel-play-circle" aria-hidden="true">
                        <Play size={22} fill="#ffffff" color="#ffffff" style={{ marginLeft: '2px' }} />
                      </span>
                    </button>
                  )}
                </div>

                <div className="reel-meta">
                  <div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.3 }}>
                      {reel.title}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-dim-dark)', marginTop: '0.15rem' }}>
                      {reel.location}
                    </p>
                  </div>
                  {reel.instagramUrl && (
                    <a
                      href={reel.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Watch ${reel.title} on Instagram`}
                      className="footer-link"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.78rem', fontWeight: 600, flexShrink: 0 }}
                    >
                      Instagram <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

