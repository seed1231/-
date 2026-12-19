import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, BookOpenText, MapPinLine, Play } from '@phosphor-icons/react';
import { HeroScene } from './HeroScene';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HERO_SLIDES = [
  {
    code: '01',
    place: '哈修塔特 · 奧地利',
    caption: '阿爾卑斯湖山秘境與鹽礦傳奇',
    src: './images/hallstatt.webp',
    pos: '62% 52%',
  },
  {
    code: '02',
    place: '瓦豪河谷 · 奧地利',
    caption: '梅爾克修道院、多瑙河遊船與杜倫施坦藍塔',
    src: './images/wachau.jpg',
    pos: '50% 48%',
  },
  {
    code: '03',
    place: '查理大橋 · 捷克布拉格',
    caption: '清晨六點半的金色河岸與百塔天際線',
    src: './images/prague.webp',
    pos: '50% 46%',
  },
  {
    code: '04',
    place: '塞切尼溫泉 · 匈牙利布達佩斯',
    caption: '週五平日清晨的新巴洛克戶外溫泉宮殿',
    src: './images/szechenyi.jpg',
    pos: '50% 44%',
  },
];

export function Hero({
  reducedMotion,
  onOpenItinerary,
  onOpenFullBrochure,
  onStartAtlasTour,
  onOpenGoogleMap,
}) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const [slideIdx, setSlideIdx] = useState(0);

  // Serene luxury editorial backdrop cross-fade (every 7s, pauses when reducedMotion)
  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42 })
        .fromTo(
          '.hero-line-inner',
          { yPercent: 60, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.58, stagger: 0.08 },
          '-=0.28'
        )
        .fromTo('.hero-lead', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.44 }, '-=0.34')
        .fromTo(
          '.hero-actions > *',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.38, stagger: 0.06 },
          '-=0.3'
        )
        .fromTo(
          '.hero-telemetry-item',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.36, stagger: 0.05 },
          '-=0.34'
        );

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 10,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -32,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <section id="top" ref={heroRef} className="hero-stage sp-hero-stage" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <div ref={bgRef} className="hero-slides-stack">
          {HERO_SLIDES.map((slide, i) => (
            <img
              key={slide.code}
              src={slide.src}
              alt=""
              fetchPriority={i === 0 ? 'high' : 'auto'}
              className={`hero-photo hero-slide-img ${i === slideIdx ? 'is-active' : ''}`}
              style={{ objectPosition: slide.pos }}
            />
          ))}
        </div>
        <HeroScene reducedMotion={reducedMotion} />
        <div className="hero-scrim sp-hero-scrim" />
      </div>

      <div ref={contentRef} className="shell hero-grid sp-hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            CENTRAL EUROPE COLLECTION · 2027.04.25 — 05.16
          </p>

          <h1 id="hero-title" className="hero-title sp-hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">慢閱中歐四國</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner hero-title-accent">二十二日純大眾運輸慢旅</span>
            </span>
          </h1>

          <p className="hero-lead">
            自維也納啟程，沿多瑙河與阿爾卑斯湖區串連布達佩斯、德國國王湖與百年鹽礦、哈修塔特、庫倫洛夫、布拉格與瓦豪河谷遊船——為首次自由行打造的精品級路線手冊。
          </p>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={onOpenFullBrochure}>
              <BookOpenText size={17} weight="regular" aria-hidden="true" />
              <span>一頁預覽 22 日全行程</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </button>
            <button type="button" className="btn-ghost" onClick={onOpenItinerary}>
              <span>逐日互動與路線示意圖</span>
            </button>
            <button type="button" className="btn-ghost" onClick={onOpenGoogleMap}>
              <MapPinLine size={16} weight="regular" aria-hidden="true" />
              <span>Google 地圖導覽</span>
            </button>
            <button type="button" className="btn-ghost" onClick={onStartAtlasTour}>
              <Play size={14} weight="fill" aria-hidden="true" />
              <span>3D 地形</span>
            </button>
          </div>
        </div>

        {/* Luxury Editorial Telemetry Card */}
        <aside className="hero-telemetry sp-hero-telemetry" aria-label="旅程核心數據">
          <div className="hero-telemetry-item">
            <span className="telemetry-num">22</span>
            <span className="telemetry-label">天完整純大眾運輸</span>
          </div>
          <div className="hero-telemetry-item">
            <span className="telemetry-num">19</span>
            <span className="telemetry-label">晚平價高分雙人房</span>
          </div>
          <div className="hero-telemetry-item">
            <span className="telemetry-num">86</span>
            <span className="telemetry-label">處精準地圖座標</span>
          </div>
          <div className="hero-telemetry-item">
            <span className="telemetry-num">16</span>
            <span className="telemetry-label">間免訂位順路美食</span>
          </div>
        </aside>
      </div>

      {/* SP Collection Style Bottom Showcase Bar & Scene Switcher */}
      <div className="shell hero-footer-bar sp-hero-footer">
        <div className="sp-slide-caption">
          <span className="sp-slide-code">{activeSlide.code}</span>
          <strong>{activeSlide.place}</strong>
          <span className="sp-slide-sep" aria-hidden="true">·</span>
          <span className="sp-slide-desc">{activeSlide.caption}</span>
        </div>

        <div className="sp-slide-controls" role="tablist" aria-label="切換首頁精選風景">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.code}
              type="button"
              role="tab"
              aria-selected={idx === slideIdx}
              className={`sp-slide-dot ${idx === slideIdx ? 'is-active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            >
              <span>{s.code}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
