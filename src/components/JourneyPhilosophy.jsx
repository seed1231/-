import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Bed, BookOpenText, ForkKnife, MapTrifold, Train } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  {
    num: '01',
    en: 'ACCOMMODATION',
    title: '高分精選・連鎖旅宿',
    metric: '19 晚約 NT$52,775 · 8.4–9.6★',
    desc: '維也納 smartments（NT$8,065）與布達佩斯 The Honest Budapest（NT$12,560）皆已鎖定，搭配高評分連鎖旅宿與庫倫洛夫 9.6★ 民宿，含機票與 19 日早餐總旅費約 NT$11.3 萬／人。',
    Icon: Bed,
    actionLabel: '查雙人房與訂房連結',
    target: 'dossier',
    targetOptions: { tab: 'stays' },
  },
  {
    num: '02',
    en: 'GASTRONOMY',
    title: '在地精選・順路餐桌',
    metric: '32 間不重複餐館 · 含 9 餐米其林',
    desc: '全程 22 天餐廳零重複！結合 Hungarikum 脆皮鴨腿、Két Szerecsen 鴨胸、94\' Konyha、Sugo Pasta Bar、PHO 100 與帝國咖啡廳等 9 餐米其林＋5 晚泡麵平衡。',
    Icon: ForkKnife,
    actionLabel: '看美食與米其林檔案',
    target: 'dossier',
    targetOptions: { tab: 'meals' },
  },
  {
    num: '03',
    en: 'PUBLIC TRANSIT',
    title: '100% 純大眾運輸無縫串連',
    metric: '火車・地鐵・跨境公車・遊船・纜車',
    desc: '全程免開車、免叫車。從機場 Railjet、百年黃線 M1、德國 840 跨境公車、DDSG 瓦豪遊船到布拉格全新玻璃車頂佩特任山纜車，每段皆附示意圖。',
    Icon: Train,
    actionLabel: '看 112 處座標與 Google 地圖',
    target: 'map',
  },
  {
    num: '04',
    en: 'CURATED RHYTHM',
    title: '反假日人潮・深度慢遊節奏',
    metric: '平日獨享溫泉・湖區・晨光大橋',
    desc: '避開 5/1 勞動節、5/6 升天節與 5/8 解放日人海：週五平日泡塞切尼溫泉、週三訪哈修塔特、週四夜逛維也納藝術史博物館，午後皆排滿精華景點。',
    Icon: MapTrifold,
    actionLabel: '開啟一頁 22 日全覽',
    target: 'full',
  },
];

/**
 * SP Collection inspired Luxury Editorial Brand Philosophy & 4-Pillar Spread
 */
export function JourneyPhilosophy({ onNavigate, reducedMotion }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        '.sp-pillar-card',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section ref={sectionRef} className="sp-philosophy-section" aria-labelledby="philosophy-title">
      <div className="shell">
        {/* Editorial Intro Split (SP Collection Signature Manifesto) */}
        <div className="sp-manifesto-grid">
          <div className="sp-manifesto-left">
            <span className="sp-en-kicker">CURATED INDEPENDENT COLLECTION · 2027</span>
            <h2 id="philosophy-title" className="sp-manifesto-title">
              慢閱中歐，
              <br />
              <span>動心每刻的自由行手冊</span>
            </h2>
          </div>

          <div className="sp-manifesto-right">
            <p>
              借鏡高端精品慢旅的節奏與留白美學，將奧地利、匈牙利、德國與捷克四國 22 天精華濃縮成一份真正好讀、好走的純大眾運輸行程。不趕打卡、不排長隊，把時間留給清晨無人的查理大橋、多瑙河晚風與阿爾卑斯湖光。
            </p>
            <div className="sp-manifesto-actions">
              <button
                type="button"
                className="sp-outline-btn"
                onClick={() => onNavigate('full')}
              >
                <BookOpenText size={16} weight="regular" aria-hidden="true" />
                <span>一頁完整預覽 22 日行程（含列印 PDF）</span>
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Four Editorial Pillars */}
        <div className="sp-pillars-grid">
          {PILLARS.map(({ num, en, title, metric, desc, Icon, actionLabel, target, targetOptions }) => (
            <article key={num} className="sp-pillar-card">
              <div className="sp-pillar-top">
                <span className="sp-pillar-num">{num}</span>
                <span className="sp-pillar-en">{en}</span>
                <span className="sp-pillar-icon" aria-hidden="true">
                  <Icon size={17} weight="regular" />
                </span>
              </div>

              <h3>{title}</h3>
              <p className="sp-pillar-metric">{metric}</p>
              <p className="sp-pillar-desc">{desc}</p>

              <button
                type="button"
                className="sp-pillar-link"
                onClick={() => onNavigate(target, targetOptions)}
              >
                <span>{actionLabel}</span>
                <ArrowRight size={14} weight="regular" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
