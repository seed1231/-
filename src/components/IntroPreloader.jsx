import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const SESSION_KEY = 'ce2027_intro_played_v1';

/**
 * Competition-grade 1.15s Editorial Opening Curtain:
 * - Plays once per browser session (never blocks returning reloads)
 * - Live numeric telemetry counter (00 -> 22 DAYS) + hairline sweep + clip-path curtain lift
 */
export function IntroPreloader({ reducedMotion }) {
  const [visible, setVisible] = useState(() => {
    if (reducedMotion || typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  const rootRef = useRef(null);
  const countRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (!visible || !rootRef.current) return undefined;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => setVisible(false),
    });

    tl.to(counter, {
      val: 22,
      duration: 0.72,
      ease: 'power2.out',
      onUpdate: () => {
        if (countRef.current) {
          countRef.current.textContent = String(Math.round(counter.val)).padStart(2, '0');
        }
      },
    })
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.68, ease: 'power3.inOut' },
        0.04
      )
      .to(
        '.intro-inner',
        { opacity: 0, y: -18, duration: 0.28, ease: 'power2.in' },
        0.78
      )
      .to(
        rootRef.current,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.56,
          ease: 'expo.inOut',
        },
        0.9
      );

    return () => tl.kill();
  }, [visible]);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="intro-curtain" aria-hidden="true">
      <div className="intro-inner">
        <span className="intro-coords">48.2082° N · 16.3738° E — VIENNA · BUDAPEST · ALPS · PRAGUE</span>
        <div className="intro-counter-row">
          <strong ref={countRef}>00</strong>
          <span>DAYS · CENTRAL EUROPE 2027</span>
        </div>
        <div className="intro-line-track">
          <div ref={lineRef} className="intro-line-fill" />
        </div>
      </div>
    </div>
  );
}
