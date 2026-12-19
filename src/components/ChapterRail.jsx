import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { CHAPTERS } from '../data/media';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Narrative 6-chapter destination rail:
 * - Desktop: rhythmic asymmetric editorial 3x2 grid with staggered GSAP ScrollTrigger reveal
 * - Mobile: smooth native horizontal scroll-snap gallery cards
 */
export function ChapterRail({ activeDayIndex, onSelectChapter, reducedMotion }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        '.chapter-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="chapters" ref={sectionRef} className="chapters-section" aria-labelledby="chapters-title">
      <div className="shell">
        <div className="chapters-head">
          <h2 id="chapters-title" className="section-title">
            六段旅程章節
          </h2>
          <p className="section-sub">點選任一章節，立即跳至該城市首日行程與立體地圖焦點。</p>
        </div>

        <div className="chapters-track" role="list">
          {CHAPTERS.map((chapter) => {
            const isCurrent =
              activeDayIndex >= chapter.startIndex && activeDayIndex <= chapter.endIndex;
            return (
              <button
                key={chapter.code}
                type="button"
                role="listitem"
                className={`chapter-card ${isCurrent ? 'is-current' : ''}`}
                onClick={() => onSelectChapter(chapter.startIndex, chapter.city)}
              >
                <div className="chapter-media">
                  <img
                    src={chapter.photo}
                    alt={`${chapter.city} — ${chapter.title}`}
                    width="480"
                    height="320"
                    loading="lazy"
                  />
                  <span className="chapter-code">{chapter.code}</span>
                  <span className="chapter-nights">{chapter.nights}</span>
                </div>
                <div className="chapter-body">
                  <div className="chapter-top">
                    <span className="chapter-dates">{chapter.dates}</span>
                    <ArrowUpRight size={16} weight="regular" className="chapter-arrow" aria-hidden="true" />
                  </div>
                  <h3>
                    {chapter.city} · {chapter.title}
                  </h3>
                  <p>{chapter.summary}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
