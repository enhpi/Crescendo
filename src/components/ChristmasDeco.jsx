import { useEffect, useRef, useState } from 'react';

// christmas season & URL override (?snow=1)
export function isChristmasSeason() {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  return (month === 11 && day >= 15) || window.location.search.includes('snow=1');
}

// christmas deco - falling snowflakes
export function ChristmasSnow() {
  const flakes = Array.from({ length: 42 }, (_, i) => ({
    id: i,
    left: `${(i * 2.4 + (i % 5) * 1.7) % 100}%`,
    delay: `${(i * 0.43) % 10}s`,
    duration: `${7 + (i % 5) * 1.8}s`,
    size: 12 + (i % 4) * 5,
    opacity: 0.42 + (i % 4) * 0.14
  }));

  return (
    <div className="snow-layer" aria-hidden="true">
      {flakes.map(f => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
            fontSize: `${f.size}px`,
            opacity: f.opacity
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}

// christmas deco - twinkling header stars
export function HeaderStars() {
  const stars = [
    { id: 1, left: '6%', top: '14%', size: 14, delay: '0s', duration: '4.2s', symbol: '✦' },
    { id: 2, left: '14%', top: '58%', size: 12, delay: '1.1s', duration: '5.0s', symbol: '✧' },
    { id: 3, left: '22%', top: '26%', size: 18, delay: '0.6s', duration: '4.6s', symbol: '✧' },
    { id: 4, left: '31%', top: '72%', size: 13, delay: '2.0s', duration: '3.9s', symbol: '✦' },
    { id: 5, left: '41%', top: '18%', size: 12, delay: '0.4s', duration: '4.8s', symbol: '✦' },
    { id: 6, left: '52%', top: '64%', size: 16, delay: '1.7s', duration: '5.2s', symbol: '✧' },
    { id: 7, left: '63%', top: '22%', size: 14, delay: '0.9s', duration: '4.1s', symbol: '✦' },
    { id: 8, left: '74%', top: '52%', size: 12, delay: '2.3s', duration: '4.9s', symbol: '✧' },
    { id: 9, left: '84%', top: '16%', size: 18, delay: '0.3s', duration: '4.4s', symbol: '✧' },
    { id: 10, left: '93%', top: '68%', size: 15, delay: '1.5s', duration: '5.1s', symbol: '✦' },
    { id: 11, left: '18%', top: '42%', size: 13, delay: '2.6s', duration: '4.5s', symbol: '✦' },
    { id: 12, left: '69%', top: '38%', size: 13, delay: '1.3s', duration: '4.7s', symbol: '✧' }
  ];

  return (
    <div className="header-stars-layer" aria-hidden="true">
      {stars.map(s => (
        <span
          key={s.id}
          className="header-star"
          style={{
            left: s.left,
            top: s.top,
            fontSize: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration
          }}
        >
          {s.symbol}
        </span>
      ))}
    </div>
  );
}

// christmas deco - santa sleigh & dropped gifts
export function SantaSleigh() {
  const [drops, setDrops] = useState([]);
  const runnerRef = useRef(null);

  useEffect(() => {
    const dropTimer = setInterval(() => {
      if (!runnerRef.current) return;
      const rect = runnerRef.current.getBoundingClientRect();
      if (rect.left > 40 && rect.left < window.innerWidth - 120 && Math.random() < 0.35) {
        const id = Date.now() + Math.random();
        const x = rect.left + 32;
        setDrops(prev => [...prev.slice(-3), { id, x }]);
        setTimeout(() => {
          setDrops(prev => prev.filter(d => d.id !== id));
        }, 4200);
      }
    }, 2400);
    return () => clearInterval(dropTimer);
  }, []);

  return (
    <div className="sleigh-layer" aria-hidden="true">
      {drops.map(d => (
        <svg
          key={d.id}
          viewBox="0 0 24 24"
          className="dropped-gift"
          style={{ left: `${d.x}px` }}
          fill="currentColor"
        >
          <rect x="4" y="10" width="16" height="11" rx="1" />
          <rect x="3" y="7" width="18" height="3.5" rx="0.5" />
          <rect x="11" y="7" width="2" height="14" fill="var(--paper)" />
          <path d="M12 7c-2-4-6-3-5 0h5zm0 0c2-4 6-3 5 0h-5z" />
        </svg>
      ))}
      <div className="sleigh-runner" ref={runnerRef}>
        <span className="sleigh-trail sleigh-trail-1">✦</span>
        <span className="sleigh-trail sleigh-trail-2">·</span>
        <span className="sleigh-trail sleigh-trail-3">✦</span>
        <span className="sleigh-trail sleigh-trail-4">·</span>
        <svg viewBox="0 0 224 58" className="sleigh-svg" fill="currentColor">
          <g className="sleigh-body">
            <path d="M12 40h46c5 0 9-3 10-8l3-12h-8l-2 9H22l-3-11h-7l4 15c1 4-2 7-4 7z" />
            <path d="M6 46h54c6 0 11-4 12-9l-3-1c-1 4-4 7-9 7H8c-2 0-3-1-3-3H2c0 3 2 6 4 6z" />
            <circle cx="34" cy="18" r="5.5" />
            <path d="M26 24c0-3 4-5 8-5s8 2 8 5v6H26z" />
            <path d="M31 13l7-6 4 4-8 3z" />
            <circle cx="43" cy="11" r="2" />
            <rect x="44" y="23" width="12" height="9" rx="2" />
          </g>
          <path d="M69 27c14 0 28 3 44 1" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <g className="reindeer-1">
            <path d="M112 26c3-3 9-4 17-4h13c5 0 8-2 10-5l3 1c-2 4-5 7-9 9h-22c-6 0-10 1-12-1z" />
            <g className="rd-head rd-head-1">
              <path d="M144 21l5-5 5 1 2 3-5 1-3 3z" />
              <path d="M148 15l1.5-6 2.5 1-1 4 3.5-2.5 1.5 1.8-5.5 3.7z" />
            </g>
            <g className="rd-leg-back rd-leg-1b">
              <path d="M117 27l-5 11 2.8 1 5-10z" />
            </g>
            <g className="rd-leg-front rd-leg-1f">
              <path d="M141 26l6 10-2.5 1.6-6-9.5z" />
            </g>
          </g>
          <path d="M150 22l12 2 8-6 2 2-7 6h-15z" />
          <g className="reindeer-2">
            <path d="M168 26c3-3 9-4 17-4h13c5 0 8-2 10-5l3 1c-2 4-5 7-9 9h-22c-6 0-10 1-12-1z" />
            <g className="rd-head rd-head-2">
              <path d="M200 21l5-5 5 1 2 3-5 1-3 3z" />
              <path d="M204 15l1.5-6 2.5 1-1 4 3.5-2.5 1.5 1.8-5.5 3.7z" />
              <circle cx="211.5" cy="18.5" r="1.8" />
            </g>
            <g className="rd-leg-back rd-leg-2b">
              <path d="M173 27l-5 11 2.8 1 5-10z" />
            </g>
            <g className="rd-leg-front rd-leg-2f">
              <path d="M197 26l6 10-2.5 1.6-6-9.5z" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

// christmas deco - pine tree footer silhouette
export function PineTreeLine() {
  return <div className="pine-footer-bg" aria-hidden="true" />;
}
