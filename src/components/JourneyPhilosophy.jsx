import { SINGLE_TOTAL } from './BudgetVisualizer';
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
    metric: '19 晚含稅約 NT$59,869 · 全訂 ✅',
    desc: `全趟 6 間精選住宿（房價 €1,621＋現場城市稅約 €91.5，含稅均 NT$3,151／晚）已 100% 鎖定完成！22 天基本旅費估計每人 NT$${SINGLE_TOTAL.toLocaleString()}。`,
    Icon: Bed,
    actionLabel: '查雙人房與訂房連結',
    target: 'dossier',
    targetOptions: { tab: 'stays' },
  },
  {
    num: '02',
    en: 'GASTRONOMY',
    title: '在地精選・順路餐桌',
    metric: "49 個餐飲地點・含點心與備案",
    desc: "行程列出用餐時間與候位備案。勞動節先取得店家回覆，換日後記得調整訂位。",
    Icon: ForkKnife,
    actionLabel: "查看餐廳與備案",
    target: 'dossier',
    targetOptions: { tab: 'meals' },
  },
  {
    num: '03',
    en: 'PUBLIC TRANSIT',
    title: "大眾運輸與步行",
    metric: '火車・地鐵・跨境公車・遊船・纜車',
    desc: "以大眾運輸與步行為主，機場、跨境巴士及船班另留緩衝。佩特任山纜車已復駛，遇維修改搭電車。",
    Icon: Train,
    actionLabel: "查看逐段動線與 Google 地圖",
    target: 'map',
  },
  {
    num: '04',
    en: 'CURATED RHYTHM',
    title: '反假日人潮・深度慢遊節奏',
    metric: '平日獨享溫泉・湖區・晨光大橋',
    desc: "溫泉排週五，會堂與聖殿排週日。湖區可視天候換日，換日後須重查班次與餐廳。",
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
