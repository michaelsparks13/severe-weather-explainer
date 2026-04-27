import type { Card as CardType } from "./stages";

export function Card({ card, active }: { card: CardType; active: boolean }) {
  const base = `card card-${card.type} ${active ? "is-active" : ""}`;

  if (card.type === "hero") {
    return (
      <div className={base}>
        <div className="hero-img-wrap">
          <img src={card.image} alt="" />
          <div className="hero-overlay" />
          <div className="hero-text">
            <div className="hero-eyebrow">June 25 – July 1, 2021</div>
            <h1 className="hero-title">{card.title}</h1>
            <div className="hero-sub">{card.subtitle}</div>
            <div className="hero-scroll">scroll ↓</div>
          </div>
        </div>
      </div>
    );
  }

  if (card.type === "title") {
    return (
      <div className={base}>
        <div className="card-head">
          <span className="c-chapter">{card.chapter}</span>
          <span className="c-kicker">{card.kicker}</span>
          <span className="c-date">{card.date}</span>
        </div>
        <h2 className="c-title">{card.title}</h2>
        <p className="c-dek">{card.dek}</p>
      </div>
    );
  }

  if (card.type === "body") {
    return (
      <div className={base}>
        <p className="c-body">{card.text}</p>
      </div>
    );
  }

  if (card.type === "term") {
    return (
      <div className={base}>
        <div className="c-term-label">Term</div>
        <div className="c-term-word">{card.word}</div>
        <div className="c-term-def">{card.def}</div>
      </div>
    );
  }

  if (card.type === "stats") {
    return (
      <div className={base}>
        <div className="c-stats-label">By the numbers</div>
        <div className="c-stats-grid">
          {card.items.map((s, i) => (
            <div className="c-stat" key={i}>
              <div className="c-stat-label">{s.label}</div>
              <div className="c-stat-value">{s.value}</div>
              {s.note && <div className="c-stat-note">{s.note}</div>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (card.type === "image") {
    return (
      <div className={base}>
        <figure className="c-figure">
          <img src={card.src} alt={card.caption} />
          <figcaption>{card.caption}</figcaption>
        </figure>
      </div>
    );
  }

  if (card.type === "cross-section") {
    return (
      <div className={base}>
        <CrossSection />
      </div>
    );
  }

  return null;
}

function CrossSection() {
  return (
    <figure className="cross-section">
      <figcaption className="cs-caption">Vertical structure of a heat dome</figcaption>
      <svg viewBox="0 0 420 260" className="cs-svg">
        <defs>
          <linearGradient id="csSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a1a18" />
            <stop offset="100%" stopColor="#4a2414" />
          </linearGradient>
          <linearGradient id="csGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2218" />
            <stop offset="100%" stopColor="#1a1510" />
          </linearGradient>
          <radialGradient id="csDome" cx="0.5" cy="1" r="0.7">
            <stop offset="0%" stopColor="#f08a3a" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#c43d18" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6e1a10" stopOpacity="0" />
          </radialGradient>
          <marker id="csArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 Z" fill="#ffd08a" />
          </marker>
        </defs>
        <rect width="420" height="220" fill="url(#csSky)" />
        <rect y="220" width="420" height="40" fill="url(#csGround)" />
        <path d="M 40 220 Q 210 50 380 220 Z" fill="url(#csDome)" />
        <path
          d="M 40 220 Q 210 50 380 220"
          fill="none"
          stroke="#ffb060"
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0.5"
        />
        <g stroke="#ffd08a" strokeWidth="1.2" fill="none" opacity="0.85">
          <path d="M 150 100 L 150 200" markerEnd="url(#csArrow)" />
          <path d="M 210 80 L 210 200" markerEnd="url(#csArrow)" />
          <path d="M 270 100 L 270 200" markerEnd="url(#csArrow)" />
        </g>

        <path
          d="M 0 90 Q 50 95 80 90 Q 110 85 120 110 Q 135 180 210 50 Q 285 180 300 110 Q 310 85 340 90 Q 370 95 420 90"
          fill="none"
          stroke="#7ab0d0"
          strokeWidth="1.6"
          opacity="0.85"
        />

        <g opacity="0.95">
          <path d="M 210 50 L 210 20 L 310 20" fill="none" stroke="#ffd08a" strokeWidth="1" opacity="0.7" />
          <g transform="translate(314 12)">
            <rect x="0" y="0" width="100" height="18" fill="rgba(10,8,6,0.9)" stroke="#ffd08a" strokeWidth="1" />
            <text
              x="7"
              y="12"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fill="#ffd08a"
              fontSize="9"
              letterSpacing="1.2"
            >
              OMEGA BLOCK · Ω
            </text>
          </g>
        </g>

        <g fontFamily="JetBrains Mono, ui-monospace, monospace" fill="#d8c8a8" fontSize="10">
          <text x="8" y="108" opacity="0.7" fill="#7ab0d0">
            jet stream ~10km
          </text>
          <text x="210" y="130" textAnchor="middle">
            SUBSIDING AIR
          </text>
          <text x="210" y="145" textAnchor="middle" fontSize="9" opacity="0.6">
            compresses &amp; heats
          </text>
          <text x="210" y="245" textAnchor="middle" fontSize="9">
            surface · extreme heat
          </text>
        </g>
      </svg>
    </figure>
  );
}
