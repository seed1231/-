import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Awwwards-grade Context-Aware Dual-Layer Magnetic Cursor (desktop fine pointer only)
 * Morphs cleanly into VIEW / EXPLORE / MAP / ↗ pills depending on hovered target
 */
export function LuxuryCursor({ reducedMotion }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    const qDotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const qDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
    const qRingX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const qRingY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    const onMove = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      // Never obstruct interactive maps (Leaflet, 3D WebGL, Google Maps embeds, route maps)
      if (
        target.closest(
          '.rmap-viewport, .rmap-iframe-wrap, .rmap-live-directions, .gmap-canvas-shell, .gmap-embedded, .gmap-multi-stage, .leaflet-container, .gmap-frame-box, .atlas-canvas-wrap, .atlas-viewport, .terrain-stage-wrap'
        )
      ) {
        setVisible(false);
        setLabel('');
        setActive(false);
        return;
      }

      setVisible(true);
      qDotX(e.clientX);
      qDotY(e.clientY);
      qRingX(e.clientX);
      qRingY(e.clientY);

      if (
        target.closest(
          '.brochure-day-photo img, .bmeal-thumb img, .brochure-stay-thumb img, .meal-photo-tile img, .dossier-card-media img, .stay-photo-frame img'
        )
      ) {
        setLabel('放大');
        setActive(true);
      } else if (target.closest('.chapter-card, .passport-holo-card')) {
        setLabel('探索');
        setActive(true);
      } else if (target.closest('a[target="_blank"]')) {
        setLabel('↗');
        setActive(true);
      } else if (target.closest('button, a, select, input')) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => gsap.to(ring, { scale: 0.84, duration: 0.12 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.2, ease: 'back.out(2)' });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className={`lux-cursor-root ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <div ref={dotRef} className={`lux-cursor-dot ${active ? 'is-active' : ''}`} />
      <div
        ref={ringRef}
        className={`lux-cursor-ring ${active ? 'is-active' : ''} ${label ? 'has-label' : ''}`}
      >
        {label && <span>{label}</span>}
      </div>
    </div>
  );
}
