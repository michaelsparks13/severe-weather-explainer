"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { STAGES, CARD_STREAM } from "./stages";
import { HeatDome } from "./HeatDome";
import { Card } from "./Card";
import "./the-dome.css";

const CITIES = [
  { x: 920, y: 560, label: "Seattle" },
  { x: 935, y: 765, label: "Portland" },
  { x: 1060, y: 280, label: "Lytton" },
  { x: 1430, y: 500, label: "Spokane" },
  { x: 1500, y: 1000, label: "Boise" },
];

export function TheDome() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeCardKey, setActiveCardKey] = useState(CARD_STREAM[0].key);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState({ w: 390, h: 844 });

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const key = (e.target as HTMLElement).dataset.key ?? "";
          if (e.isIntersecting) visible.set(key, e.intersectionRatio);
          else visible.delete(key);
        });
        if (visible.size > 0) {
          let bestKey: string | null = null;
          let bestR = -1;
          visible.forEach((r, k) => {
            if (r > bestR) {
              bestR = r;
              bestKey = k;
            }
          });
          if (bestKey) {
            setActiveCardKey(bestKey);
            const card = CARD_STREAM.find((c) => c.key === bestKey);
            if (card) setActiveStageIdx(card.stageIdx);
          }
        }
      },
      { root, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    Object.values(cardRefs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        setViewport({ w: e.contentRect.width, h: e.contentRect.height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const currentStage = STAGES[activeStageIdx];
  const isHero = currentStage.id === "hero";
  const currentCard = CARD_STREAM.find((c) => c.key === activeCardKey);
  const isImageMoment =
    !!currentCard && (currentCard.type === "image" || currentCard.type === "hero");

  const worldStyle = useMemo(() => {
    const { w, h } = viewport;
    const minScale = Math.max(w / 2400, h / 1600);
    const s = Math.max(currentStage.camera.scale * minScale, minScale);
    const cx = currentStage.camera.x;
    const cy = currentStage.camera.y;
    let tx = w / 2 - cx * s;
    let ty = h / 2 - cy * s;
    tx = Math.min(0, Math.max(w - 2400 * s, tx));
    ty = Math.min(0, Math.max(h - 1600 * s, ty));
    return {
      transform: `translate(${tx}px, ${ty}px) scale(${s})`,
      transformOrigin: "0 0" as const,
    };
  }, [viewport, currentStage]);

  return (
    <div className="the-dome">
      <Link href="/" className="back-link" aria-label="Back to index">
        ← Index
      </Link>

      <div className={`world-viewport ${isHero ? "is-hero" : ""}`} ref={viewportRef}>
        <div
          className={`world ${isImageMoment && !isHero ? "is-dim" : ""}`}
          style={worldStyle}
        >
          <img className="world-map" src="/media/heat-dome/map.svg" alt="Pacific Northwest" />
          <HeatDome dome={currentStage.dome} />
          <svg className="world-cities" viewBox="0 0 2400 1600" preserveAspectRatio="xMidYMid slice">
            {CITIES.map((c, i) => (
              <g key={i} transform={`translate(${c.x} ${c.y})`}>
                <circle r="7" fill="#f5e3c8" stroke="#2a1a12" strokeWidth="2" />
                <circle r="14" fill="none" stroke="#f5e3c8" strokeWidth="1" opacity="0.4" />
                <text
                  x="18"
                  y="6"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  fontSize="22"
                  fill="#f5e3c8"
                  opacity="0.85"
                  letterSpacing="1"
                >
                  {c.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div className="world-vignette" />
      </div>

      <div className="scroller" ref={scrollerRef}>
        {CARD_STREAM.map((card) => (
          <section
            key={card.key}
            ref={(el) => {
              cardRefs.current[card.key] = el;
            }}
            data-key={card.key}
            className={`card-section card-section-${card.type}`}
          >
            <Card card={card} active={card.key === activeCardKey} />
          </section>
        ))}
      </div>
    </div>
  );
}
