import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Train } from '@phosphor-icons/react';
import { alpineAudio } from '../utils/alpineAudio';

gsap.registerPlugin(ScrollTrigger);

const FLAP_LEGS = [
  { dayIndex: 1, date: '04/26', train: 'RJX', from: 'VIE T3', to: 'WIEN HBF', dep: '08:30', dur: '0H 15M', price: '€4.5' },
  { dayIndex: 4, date: '04/29', train: 'EC 143', from: 'WIEN HBF', to: 'BUDAPEST', dep: '09:40', dur: '2H 49M', price: '€15+' },
  { dayIndex: 8, date: '05/03', train: 'RJX 62', from: 'BUDAPEST', to: 'SALZBURG', dep: '08:40', dur: '5H 23M', price: '€29+' },
  { dayIndex: 9, date: '05/04', train: 'BUS 840', from: 'SALZBURG', to: 'KONIGSSEE', dep: '08:15', dur: '0H 50M', price: '€12.8' },
  { dayIndex: 13, date: '05/08', train: 'REGIOJET', from: 'KRUMLOV', to: 'PRAGUE', dep: '12:00', dur: '2H 45M', price: '€9+' },
  { dayIndex: 18, date: '05/13', train: 'RJ 73', from: 'PRAGUE', to: 'WIEN HBF', dep: '08:36', dur: '4H 13M', price: '€19+' },
  { dayIndex: 19, date: '05/14', train: 'DDSG', from: 'MELK', to: 'DURNSTEIN', dep: '13:50', dur: '1H 20M', price: '€29+' },
];

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:./€+- ';

function SplitFlapText({ text, triggerKey, reducedMotion }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(text);
      return undefined;
    }
    const target = String(text);
    let frame = 0;
    const totalFrames = 14;
    const id = window.setInterval(() => {
      frame += 1;
      const locked = Math.floor((frame / totalFrames) * target.length);
      let out = '';
      for (let i = 0; i < target.length; i += 1) {
        if (i < locked || target[i] === ' ') {
          out += target[i];
        } else {
          out += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      setDisplay(out);
      if (frame >= totalFrames) {
        setDisplay(target);
        window.clearInterval(id);
      }
    }, 34);
    return () => window.clearInterval(id);
  }, [text, triggerKey, reducedMotion]);

  return (
    <span className="sflap-word" aria-label={text}>
      {display.split('').map((ch, i) => (
        <span key={i} className={`sflap-cell ${ch === ' ' ? 'is-space' : ''}`}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/**
 * Authentic European Central Station Mechanical Split-Flap Departure Board
 * + Scroll-Velocity-Reactive Kinetic Typography Marquee
 */
export function StationSplitFlap({ onJumpToDay, reducedMotion }) {
  const [selectedLeg, setSelectedLeg] = useState(1);
  const [flipTick, setFlipTick] = useState(0);
  const marqueeTrackRef = useRef(null);
  const sectionRef = useRef(null);

  // Scroll-velocity-reactive horizontal kinetic ribbon
  useEffect(() => {
    if (reducedMotion || !marqueeTrackRef.current) return undefined;
    const track = marqueeTrackRef.current;
    let x = 0;
    let dir = -1;
    let boost = 0;

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) > 25) {
          dir = v > 0 ? -1 : 1;
          boost = Math.min(8, Math.abs(v) / 380);
        }
      },
    });

    const tick = () => {
      boost *= 0.94;
      x += dir * (0.65 + boost);
      const half = track.scrollWidth / 2;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x >= 0) x -= half;
      }
      track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
    };
    gsap.ticker.add(tick);

    return () => {
      st.kill();
      gsap.ticker.remove(tick);
    };
  }, [reducedMotion]);

  const active = FLAP_LEGS[selectedLeg];

  const handleSelectLeg = (idx) => {
    setSelectedLeg(idx);
    setFlipTick((n) => n + 1);
    alpineAudio.playChime(440 + idx * 55);
  };

  return (
    <section ref={sectionRef} className="splitflap-section" aria-label="中歐鐵道翻牌時刻表">
      {/* Scroll-Velocity-Reactive Kinetic Typography Ribbon */}
      <div className="kinetic-ribbon" aria-hidden="true">
        <div ref={marqueeTrackRef} className="kinetic-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="kinetic-group">
              <span>VIENNA 維也納</span>
              <i>✦</i>
              <span>BUDAPEST 布達佩斯</span>
              <i>✦</i>
              <span>KÖNIGSSEE 國王湖</span>
              <i>✦</i>
              <span>HALLSTATT 哈修塔特</span>
              <i>✦</i>
              <span>ČESKÝ KRUMLOV 庫倫洛夫</span>
              <i>✦</i>
              <span>PRAGUE 布拉格</span>
              <i>✦</i>
              <span>WACHAU 瓦豪河谷</span>
              <i>✦</i>
            </div>
          ))}
        </div>
      </div>

      {/* Mechanical European Station Split-Flap Departure Board */}
      <div className="shell splitflap-shell">
        <div className="splitflap-board">
          <div className="sflap-board-head">
            <div className="sflap-title-group">
              <Train size={18} weight="fill" aria-hidden="true" />
              <span>ABFAHRT · DEPARTURES · 中歐跨城即時翻牌看板</span>
            </div>
            <button
              type="button"
              className="sflap-jump-btn"
              onClick={() => onJumpToDay(active.dayIndex)}
            >
              <span>查看該日行程</span>
              <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="sflap-hero-readout">
            <div className="sflap-col">
              <small>DATE</small>
              <SplitFlapText text={active.date} triggerKey={flipTick} reducedMotion={reducedMotion} />
            </div>
            <div className="sflap-col">
              <small>EXPRESS</small>
              <SplitFlapText text={active.train} triggerKey={flipTick} reducedMotion={reducedMotion} />
            </div>
            <div className="sflap-col is-wide">
              <small>ORIGIN → DESTINATION</small>
              <SplitFlapText
                text={`${active.from} > ${active.to}`}
                triggerKey={flipTick}
                reducedMotion={reducedMotion}
              />
            </div>
            <div className="sflap-col">
              <small>DEPART</small>
              <SplitFlapText text={active.dep} triggerKey={flipTick} reducedMotion={reducedMotion} />
            </div>
            <div className="sflap-col">
              <small>FARE</small>
              <SplitFlapText text={active.price} triggerKey={flipTick} reducedMotion={reducedMotion} />
            </div>
          </div>

          <div className="sflap-selector-row" role="tablist" aria-label="切換跨城班次">
            {FLAP_LEGS.map((leg, idx) => (
              <button
                key={`${leg.date}-${leg.to}`}
                type="button"
                role="tab"
                aria-selected={idx === selectedLeg}
                className={`sflap-tab ${idx === selectedLeg ? 'is-active' : ''}`}
                onClick={() => handleSelectLeg(idx)}
              >
                <span>{leg.date}</span>
                <strong>{leg.to}</strong>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
