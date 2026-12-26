import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, MapTrifold } from '@phosphor-icons/react';
import { CHAPTERS, salzburgHighlights } from '../data/media';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Narrative 6-chapter destination rail:
 * - GSAP Clip-Path Editorial Curtain reveal + subtle 3D specular tilt on hover
 * - Direct 3D Central Europe Flyover showcase banner
 */
export function ChapterRail({
  tripState,
  activeDayIndex,
  onSelectChapter,
  onStartAtlasTour,
  reducedMotion,
}) {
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
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
      gsap.fromTo(
        '.chapter-media',
        { clipPath: 'inset(12% 0% 0% 0% round 8px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 8px)',
          duration: 0.85,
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

  // Subtle GPU 3D tilt + warm specular glare on desktop hover
  const handleCardMove = (e) => {
    if (reducedMotion) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 6.5;
    const rotX = (0.5 - py) * 5.5;
    card.style.setProperty('--mx', `${Math.round(px * 100)}%`);
    card.style.setProperty('--my', `${Math.round(py * 100)}%`);
    card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = '';
  };

  return (
    <section id="chapters" ref={sectionRef} className="chapters-section" aria-labelledby="chapters-title">
      <div className="shell">
        <div className="chapters-head">
          <div>
            <h2 id="chapters-title" className="section-title">
              六段旅程章節
            </h2>
            <p className="section-sub">點選任一章節，立即跳至該城市首日行程與路線規劃。</p>
          </div>
          {onStartAtlasTour && (
            <button type="button" className="atlas-flyover-pill" onClick={onStartAtlasTour}>
              <MapTrifold size={16} weight="bold" aria-hidden="true" />
              <span>開啟中歐 Google 路線地圖</span>
              <ArrowRight size={13} weight="bold" aria-hidden="true" />
            </button>
          )}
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
                className={`chapter-card is-tilt-card ${isCurrent ? 'is-current' : ''}`}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                onClick={() => onSelectChapter(chapter.startIndex, chapter.city)}
              >
                <span className="card-glare" aria-hidden="true" />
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
                  <p>{chapter.startIndex === 14
                    ? salzburgHighlights(tripState).summary
                    : chapter.startIndex === 8 && tripState.karlovyVary
                      ? '查理大橋晨拍、布拉格城堡與高堡。5/7 從 Florenc 出發，往返卡羅維瓦利，雙程客運待確認。'
                      : chapter.summary}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
