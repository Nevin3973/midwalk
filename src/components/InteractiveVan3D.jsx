import { useState, useRef, useEffect, useCallback } from 'react';
import { Sun, Moon, Upload, Play, Pause } from 'lucide-react';

// Exact inner LED bezel corners on /instagram/midwalk_van_clean.jpg (1440 x 806)
const SCREEN_CORNERS = [
  [0.171, 0.123], // Top-Left
  [0.489, 0.155], // Top-Right
  [0.484, 0.576], // Bottom-Right
  [0.164, 0.569], // Bottom-Left
];

const SLIDE_DURATION_MS = 3500;

const BRAND_MOCKUPS = [
  {
    id: 'pizzahut',
    label: 'Pizza Hut',
    logo: '/instagram/hl_pizzahut.jpg',
    bg: 'linear-gradient(135deg, #b80d28 0%, #d81335 60%, #8f081d 100%)',
    headline: '4 COURSE MEAL',
    highlight: '₹99*',
    highlightColor: '#fde047',
    sub: 'Dine-In · Takeaway',
    textColor: '#ffffff',
  },
  {
    id: 'toyota',
    label: 'Toyota',
    logo: '/instagram/hl_toyota.jpg',
    bg: 'linear-gradient(135deg, #141820 0%, #232a36 60%, #141820 100%)',
    headline: 'TOYOTA',
    highlight: 'SHOWROOM LAUNCH',
    highlightColor: '#f87171',
    sub: 'Book a Test Drive',
    textColor: '#ffffff',
  },
  {
    id: 'kia',
    label: 'Kia',
    logo: '/instagram/hl_kia.jpg',
    bg: 'linear-gradient(135deg, #0b0e14 0%, #1a212e 60%, #0b0e14 100%)',
    headline: 'KIA MOTORS',
    highlight: 'Movement that inspires',
    highlightColor: '#cbd5e1',
    sub: 'Visit your nearest showroom',
    textColor: '#ffffff',
  },
  {
    id: 'esaf',
    label: 'ESAF',
    logo: '/instagram/hl_esaf.jpg',
    bg: 'linear-gradient(135deg, #991b1b 0%, #b91c1c 60%, #7f1d1d 100%)',
    headline: 'ESAF BANK',
    highlight: 'Joy of Banking',
    highlightColor: '#fecaca',
    sub: 'Small Finance Bank',
    textColor: '#ffffff',
  },
  {
    id: 'klf',
    label: 'KLF 2026',
    logo: '/instagram/hl_klf.jpg',
    bg: 'linear-gradient(135deg, #074480 0%, #0b63b6 60%, #06396b 100%)',
    headline: 'KLF 2026',
    highlight: 'Kerala Literature Festival',
    highlightColor: '#fef08a',
    sub: 'Kozhikode Beach',
    textColor: '#ffffff',
  },
  {
    id: 'haritham',
    label: 'Haritham',
    logo: '/instagram/hl_haritham.jpg',
    bg: 'linear-gradient(135deg, #b45309 0%, #d97706 55%, #92400e 100%)',
    headline: 'HARITHAM',
    highlight: 'The King of Tastes',
    highlightColor: '#fef3c7',
    sub: 'Kozhikode · Kerala',
    textColor: '#ffffff',
  },
];

function computeHomographyMatrix3d(srcW, srcH, dstPoints) {
  const src = [
    [0, 0],
    [srcW, 0],
    [srcW, srcH],
    [0, srcH],
  ];

  const A = [];
  const b = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dstPoints[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }

  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    }
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];

    const pivot = A[i][i] || 1e-10;
    for (let k = i + 1; k < n; k++) {
      const factor = A[k][i] / pivot;
      for (let j = i; j < n; j++) A[k][j] -= factor * A[i][j];
      b[k] -= factor * b[i];
    }
  }

  const h = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = b[i];
    for (let j = i + 1; j < n; j++) sum -= A[i][j] * h[j];
    h[i] = sum / (A[i][i] || 1e-10);
  }

  const m = [
    h[0], h[3], 0, h[6],
    h[1], h[4], 0, h[7],
    0,    0,    1, 0,
    h[2], h[5], 0, 1,
  ];
  return `matrix3d(${m.map((v) => v.toFixed(6)).join(',')})`;
}

export default function InteractiveVan3D({ embedded = false, dark = false }) {
  const stageRef = useRef(null);
  const tabsRef = useRef(null);
  const fileInputRef = useRef(null);

  const [mode, setMode] = useState('day');
  const [activeId, setActiveId] = useState('pizzahut');
  const [customImage, setCustomImage] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [matrix, setMatrix] = useState('');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const SRC_W = 480;
  const SRC_H = 360;

  const updateMatrix = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dst = SCREEN_CORNERS.map(([fx, fy]) => [fx * rect.width, fy * rect.height]);
    setMatrix(computeHomographyMatrix3d(SRC_W, SRC_H, dst));
  }, []);

  useEffect(() => {
    updateMatrix();
    const el = stageRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(updateMatrix);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateMatrix]);

  // Automatic smooth demo slideshow cycling across brand ads on the LED van screen
  useEffect(() => {
    if (!isPlaying || isHovered || activeId === 'custom') return undefined;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = BRAND_MOCKUPS.findIndex((b) => b.id === prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % BRAND_MOCKUPS.length;
        return BRAND_MOCKUPS[nextIdx].id;
      });
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, activeId]);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setTilt({
      rx: Number((-(py - 0.5) * 4.5).toFixed(2)),
      ry: Number(((px - 0.5) * 5.5).toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const handleSelectBrand = (id, buttonEl) => {
    setActiveId(id);
    const track = tabsRef.current;
    if (track && buttonEl && track.scrollWidth > track.clientWidth) {
      const targetLeft =
        buttonEl.offsetLeft - track.clientWidth / 2 + buttonEl.offsetWidth / 2;
      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleTogglePlay = () => {
    if (activeId === 'custom') {
      setActiveId(BRAND_MOCKUPS[0].id);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomImage(String(reader.result));
      setActiveId('custom');
      setIsPlaying(false);
    };
    reader.readAsDataURL(file);
  };

  const isNight = mode === 'night';
  const showSlideshowActive = isPlaying && activeId !== 'custom';

  const content = (
    <div
      className={dark ? 'van-shell' : 'van-shell van-shell-light'}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ perspective: '1300px', overflow: 'clip', background: '#071326' }}>
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1440 / 806',
            overflow: 'clip',
            background: '#0a1a33',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${tilt.active ? 'scale(1.006)' : 'scale(1)'}`,
            transition: tilt.active
              ? 'transform 0.08s linear'
              : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform',
          }}
        >
          <img
            src="/instagram/midwalk_van_clean.jpg"
            alt="Midwalk mobile LED advertising van"
            onLoad={updateMatrix}
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              objectFit: 'cover',
              filter: isNight
                ? 'brightness(0.42) contrast(1.12) saturate(0.88)'
                : 'brightness(1.01) contrast(1.02)',
              transition: 'filter 0.3s ease',
            }}
          />

          {isNight && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '10%',
                top: '4%',
                width: '46%',
                height: '62%',
                background:
                  'radial-gradient(ellipse at center, rgba(125, 194, 251, 0.34) 0%, rgba(60, 154, 232, 0.1) 55%, transparent 75%)',
                pointerEvents: 'none',
                mixBlendMode: 'screen',
              }}
            />
          )}

          {/* Perspective-Mapped Live Crossfading LED Display */}
          {matrix && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: `${SRC_W}px`,
                height: `${SRC_H}px`,
                transformOrigin: '0 0',
                transform: matrix,
                overflow: 'clip',
                background: '#0a1a33',
                boxShadow: isNight
                  ? '0 0 34px rgba(125, 194, 251, 0.52)'
                  : 'inset 0 0 10px rgba(0, 0, 0, 0.22)',
              }}
            >
              {BRAND_MOCKUPS.map((mock) => {
                const isCurrent = activeId === mock.id;
                return (
                  <div
                    key={mock.id}
                    aria-hidden={!isCurrent}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: mock.bg,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '24px',
                      textAlign: 'center',
                      color: mock.textColor,
                      opacity: isCurrent ? 1 : 0,
                      transition: 'opacity 0.55s ease',
                      pointerEvents: 'none',
                    }}
                  >
                    <img
                      src={mock.logo}
                      alt={`${mock.label} logo`}
                      style={{
                        width: '78px',
                        height: '78px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid rgba(255, 255, 255, 0.92)',
                        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.32)',
                        marginBottom: '14px',
                        background: '#ffffff',
                      }}
                    />

                    <div
                      style={{
                        fontFamily: 'var(--font-head)',
                        fontSize: '30px',
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {mock.headline}
                    </div>

                    <div
                      style={{
                        fontFamily: 'var(--font-head)',
                        fontSize: mock.id === 'pizzahut' ? '48px' : '22px',
                        fontWeight: 700,
                        lineHeight: 1.15,
                        color: mock.highlightColor,
                        marginTop: '4px',
                        marginBottom: '10px',
                      }}
                    >
                      {mock.highlight}
                    </div>

                    <div style={{ fontSize: '13px', fontWeight: 500, opacity: 0.9 }}>
                      {mock.sub}
                    </div>
                  </div>
                );
              })}

              {customImage && (
                <img
                  src={customImage}
                  alt="Custom brand ad preview on Midwalk LED van"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    opacity: activeId === 'custom' ? 1 : 0,
                    transition: 'opacity 0.45s ease',
                  }}
                />
              )}

              {/* Subtle Outdoor LED Pixel-Pitch Texture */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'repeating-linear-gradient(0deg, rgba(0,0,0,0.13) 0px, rgba(0,0,0,0.13) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(0,0,0,0.11) 0px, rgba(0,0,0,0.11) 1px, transparent 1px, transparent 4px)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          )}

          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, ${tilt.active ? (isNight ? 0.08 : 0.12) : 0}) 0%, transparent 45%)`,
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* Integrated Brand Slideshow Toolbar */}
      <div className={dark ? 'van-toolbar-dark' : 'van-toolbar-light'}>
        <div
          ref={tabsRef}
          className="van-tabs"
          role="tablist"
          aria-label="Brand screen previews"
        >
          {BRAND_MOCKUPS.map((brand) => {
            const isActive = activeId === brand.id;
            const cls = dark
              ? isActive
                ? 'van-tab-dark van-tab-dark-active'
                : 'van-tab-dark'
              : isActive
                ? 'van-tab-light van-tab-light-active'
                : 'van-tab-light';
            return (
              <button
                key={brand.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={(e) => handleSelectBrand(brand.id, e.currentTarget)}
                className={cls}
              >
                {brand.label}
              </button>
            );
          })}
        </div>

        <div className="van-actions">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={
              dark
                ? activeId === 'custom'
                  ? 'van-action-dark van-action-dark-active van-action-upload'
                  : 'van-action-dark van-action-upload'
                : activeId === 'custom'
                  ? 'van-action-light van-action-light-active van-action-upload'
                  : 'van-action-light van-action-upload'
            }
          >
            <Upload size={13} aria-hidden="true" />
            <span>Upload your brand ad</span>
          </button>

          <button
            type="button"
            onClick={() => setMode(isNight ? 'day' : 'night')}
            className={dark ? 'van-action-dark' : 'van-action-light'}
          >
            {isNight ? <Sun size={13} aria-hidden="true" /> : <Moon size={13} aria-hidden="true" />}
            <span>{isNight ? 'Day view' : 'Night view'}</span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={showSlideshowActive ? 'Pause demo slideshow' : 'Play demo slideshow'}
            title={showSlideshowActive ? 'Pause slideshow' : 'Play slideshow'}
            className={dark ? 'van-action-dark van-action-icon' : 'van-action-light van-action-icon'}
          >
            {showSlideshowActive ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <section id="van-3d" className="section">
      <div className="container">
        <div style={{ maxWidth: '580px', marginBottom: '1.35rem' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 1.15rem + 1.8vw, 2.05rem)', marginBottom: '0.35rem' }}>
            Preview your ad on our LED van
          </h2>
          <p style={{ color: 'var(--ink-body)', fontSize: '0.94rem' }}>
            Watch the live demo slideshow or upload your own brand poster to test how it reads on the screen.
          </p>
        </div>
        {content}
      </div>
    </section>
  );
}
