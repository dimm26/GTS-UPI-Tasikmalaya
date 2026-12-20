import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { EmotionId } from '../data/slides';
import { EMOTIONS } from '../data/slides';

interface AmbientOrbsProps {
  activeEmotion: EmotionId;
}

const ORB_SPECS = [
  { size: 120, left: '6%', top: '16%', color: '#f6dc35', opacity: 0.24 },
  { size: 78, left: '14%', top: '68%', color: '#3b82d6', opacity: 0.28 },
  { size: 150, left: '88%', top: '12%', color: '#9b6be0', opacity: 0.22 },
  { size: 92, left: '82%', top: '72%', color: '#f07c24', opacity: 0.22 },
  { size: 64, left: '48%', top: '8%', color: '#1fa8a8', opacity: 0.2 },
  { size: 110, left: '68%', top: '82%', color: '#5eb93f', opacity: 0.16 },
  { size: 58, left: '28%', top: '84%', color: '#e03c28', opacity: 0.2 },
];

export function AmbientOrbs({ activeEmotion }: AmbientOrbsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const emotionMeta = EMOTIONS[activeEmotion];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const orbs = gsap.utils.toArray<HTMLElement>('.hq-orb-node');
      orbs.forEach((orb, idx) => {
        gsap.to(orb, {
          y: idx % 2 === 0 ? -18 : 18,
          x: idx % 3 === 0 ? 14 : -12,
          scale: 1.06,
          force3D: true,
          duration: 4.5 + idx * 0.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 contain-strict"
    >
      {/* Dynamic tinted wash following the active slide's emotion */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(58% 50% at 18% 50%, ${emotionMeta.glowRgba}, transparent 68%)`,
          opacity: 0.55,
        }}
      />

      {/* Subtle memory-orb shelf column glow on far left like Headquarters */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0e0824]/60 to-transparent" />

      {ORB_SPECS.map((orb, i) => (
        <span
          key={i}
          className="hq-orb-node absolute rounded-full will-change-transform"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.left,
            top: orb.top,
            opacity: orb.opacity,
            background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.92) 0%, ${orb.color} 40%, transparent 72%)`,
          }}
        />
      ))}
    </div>
  );
}
