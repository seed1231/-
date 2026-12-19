import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, MapPinLine, Play } from '@phosphor-icons/react';
import { HeroScene } from './HeroScene';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero({ reducedMotion, onOpenItinerary, onStartAtlasTour, onOpenGoogleMap }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 })
        .fromTo(
          '.hero-line-inner',
          { yPercent: 65, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.56, stagger: 0.08 },
          '-=0.28'
        )
        .fromTo('.hero-lead', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.42 }, '-=0.34')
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
          yPercent: 12,
          scale: 1.08,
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
          y: -36,
          opacity: 0.3,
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

  return (
    <section id="top" ref={heroRef} className="hero-stage" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <img
          ref={bgRef}
          src="./images/hallstatt.webp"
          alt=""
          fetchPriority="high"
          className="hero-photo"
        />
        <HeroScene reducedMotion={reducedMotion} />
        <div className="hero-scrim" />
      </div>

      <div ref={contentRef} className="shell hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            奧地利 · 匈牙利 · 德國 · 捷克
          </p>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">中歐蜜月</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner hero-title-accent">二十二日行旅</span>
            </span>
          </h1>

          <p className="hero-lead">
            2027 春季自維也納啟程，沿多瑙河與阿爾卑斯湖區走過布達佩斯、薩爾茲堡、庫倫洛夫與布拉格。
          </p>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={onOpenItinerary}>
              <span>進入每日行程</span>
              <ArrowRight size={17} weight="regular" aria-hidden="true" />
            </button>
            <button type="button" className="btn-ghost" onClick={onStartAtlasTour}>
              <Play size={15} weight="fill" aria-hidden="true" />
              <span>3D 路線導覽</span>
            </button>
            <button type="button" className="btn-ghost" onClick={onOpenGoogleMap}>
              <MapPinLine size={16} weight="regular" aria-hidden="true" />
              <span>Google 座標地圖</span>
            </button>
          </div>
        </div>

        <aside className="hero-telemetry" aria-label="旅程摘要數據">
          <div className="hero-telemetry-item">
            <span className="telemetry-num">22</span>
            <span className="telemetry-label">天完整行程</span>
          </div>
          <div className="hero-telemetry-item">
            <span className="telemetry-num">19</span>
            <span className="telemetry-label">晚精選住宿</span>
          </div>
          <div className="hero-telemetry-item">
            <span className="telemetry-num">78</span>
            <span className="telemetry-label">處精準座標</span>
          </div>
          <div className="hero-telemetry-item">
            <span className="telemetry-num">15</span>
            <span className="telemetry-label">間私房餐桌</span>
          </div>
        </aside>
      </div>

      <div className="shell hero-footer-bar">
        <span className="hero-route-ribbon">
          維也納 → 布達佩斯 → 薩爾茲堡 → 庫倫洛夫 → 布拉格 → 維也納
        </span>
        <a href="#credits" className="hero-photo-credit">
          哈修塔特 · 奧地利
        </a>
      </div>
    </section>
  );
}
