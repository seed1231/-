import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ArrowSquareOut,
  Bed,
  ForkKnife,
  Footprints,
  Gift,
  Info,
  MapPin,
  MapPinLine,
  SuitcaseRolling,
} from '@phosphor-icons/react';
import { MEALS, MEAL_CITIES, STAYS } from '../data/tripData';
import { SOUVENIRS, SOUVENIR_COUNTRIES, SOUVENIR_GUIDES } from '../data/souvenirs';
import { STAY_TO_PLACE_ID } from '../data/geoPlaces';
import { buildWalkUrl } from './StayCard';
import { BudgetVisualizer } from './BudgetVisualizer';

gsap.registerPlugin(useGSAP);

const STAY_CHECKIN_DAY = {
  V1: 1,
  B1: 4,
  S1: 8,
  C1: 12,
  P1: 13,
  V2: 18,
};

const MEAL_TO_PLACE_ID = {
  'V-R1': 'meal-v1',
  'V-R2': 'meal-v2',
  'V-R3': 'meal-v3',
  'V-R4': 'meal-v4',
  'B-R1': 'meal-b1',
  'B-R2': 'meal-b2',
  'B-R3': 'meal-b3',
  'S-R1': 'meal-s1',
  'S-R2': 'meal-s2',
  'K-R1': 'meal-k1',
  'H-R1': 'meal-h1',
  'C-R1': 'meal-c1',
  'P-R1': 'meal-p1',
  'P-R2': 'meal-p2',
  'P-R3': 'meal-p3',
  'P-R4': 'meal-p4',
};

const CITY_FILTERS = ['全部', '維也納', '布達佩斯', '薩爾茲堡', '國王湖', '哈修塔特', '庫倫洛夫', '布拉格'];

function googleMapSearch(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function DossierSection({
  activeTab: controlledTab,
  onTabChange,
  onJumpToDay,
  onOpenPlaceInGoogleMap,
  reducedMotion,
}) {
  const [internalTab, setInternalTab] = useState('stays');
  const activeTab = controlledTab || internalTab;
  const setActiveTab = (next) => {
    setInternalTab(next);
    onTabChange?.(next);
  };
  const [cityFilter, setCityFilter] = useState('全部');
  const [souvenirCountry, setSouvenirCountry] = useState('全部');
  const sectionRef = useRef(null);

  const stayEntries = useMemo(() => Object.entries(STAYS), []);
  const mealEntries = useMemo(() => {
    return Object.entries(MEALS)
      .map(([code, meal]) => ({
        code,
        city: MEAL_CITIES[code[0]] || '',
        ...meal,
      }))
      .filter((m) => cityFilter === '全部' || m.city === cityFilter);
  }, [cityFilter]);

  const souvenirEntries = useMemo(
    () =>
      souvenirCountry === '全部'
        ? SOUVENIRS
        : SOUVENIRS.filter((s) => s.country === souvenirCountry),
    [souvenirCountry]
  );

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        '.dossier-item',
        { opacity: 0.2, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          stagger: 0.03,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    },
    { scope: sectionRef, dependencies: [activeTab, cityFilter, souvenirCountry, reducedMotion] }
  );

  return (
    <section id="dossier" ref={sectionRef} className="dossier-section page-view-padded" aria-labelledby="dossier-title">
      <div className="shell">
        <div className="dossier-header">
          <div>
            <h1 id="dossier-title" className="section-title">
              住宿、餐桌與伴手禮檔案
            </h1>
            <p className="section-sub">
              19 晚高分精選住宿估約 NT$50,450（平均約 NT$2,655／晚，全落於 NT$2,100–3,200、評價 8.4–9.6★ 且全可免費取消；含機票 NT$33,153 之 22 天總旅費約 NT$10.3 萬／人），搭配 16 間順路在地餐館與 16 項四國必買伴手禮指南。
            </p>
          </div>

          <div className="dossier-tabs" role="tablist" aria-label="切換住宿、餐飲或伴手禮清單">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'stays'}
              className={`dossier-tab ${activeTab === 'stays' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('stays')}
            >
              <Bed size={16} weight="regular" aria-hidden="true" />
              <span>精選住宿（6）</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'meals'}
              className={`dossier-tab ${activeTab === 'meals' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('meals')}
            >
              <ForkKnife size={16} weight="regular" aria-hidden="true" />
              <span>順路餐桌（16）</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'souvenirs'}
              className={`dossier-tab ${activeTab === 'souvenirs' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('souvenirs')}
            >
              <Gift size={16} weight="regular" aria-hidden="true" />
              <span>必買伴手禮（{SOUVENIRS.length}）</span>
            </button>
          </div>
        </div>

        <BudgetVisualizer reducedMotion={reducedMotion} />

        {activeTab === 'stays' ? (
          <div className="stays-ledger">
            {stayEntries.map(([code, stay], idx) => {
              const isNonRefundable = stay.info.includes('不可退款');
              const placeId = STAY_TO_PLACE_ID[code];
              return (
                <article key={code} className="stay-ledger-card dossier-item">
                  {stay.photo && (
                    <figure className="dossier-card-media">
                      <img
                        src={stay.photo}
                        alt={`${stay.name} 飯店實景`}
                        width="640"
                        height="380"
                        loading="lazy"
                      />
                    </figure>
                  )}
                  <div className="ledger-top">
                    <span className="ledger-index">0{idx + 1} · {stay.city}</span>
                    <span className={`cancel-pill ${isNonRefundable ? 'is-strict' : ''}`}>
                      {isNonRefundable ? '不可退款方案' : '可免費取消'}
                    </span>
                  </div>

                  <h3>{stay.name}</h3>
                  <p className="ledger-dates">{stay.dates}</p>
                  <p className="ledger-price">{stay.price}</p>

                  <div className="ledger-station">
                    <Footprints size={14} weight="regular" aria-hidden="true" />
                    <span>
                      {stay.station} · {stay.walk}
                    </span>
                  </div>

                  <p className="ledger-info">{stay.info}</p>

                  {stay.bookingTip && (
                    <div className="stay-booking-note">
                      <strong>比價備註：</strong>
                      <span>{stay.bookingTip}</span>
                      {stay.bookingLinks && (
                        <div className="stay-booking-links">
                          {stay.bookingLinks.map((lnk) => (
                            <a
                              key={lnk.url}
                              href={lnk.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-ext-link"
                            >
                              <span>{lnk.label}</span>
                              <ArrowSquareOut size={12} weight="regular" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="ledger-footer">
                    <div className="ledger-links">
                      {placeId && onOpenPlaceInGoogleMap && (
                        <button
                          type="button"
                          className="copy-address-btn is-accent"
                          onClick={() => onOpenPlaceInGoogleMap(placeId)}
                        >
                          <MapPinLine size={13} weight="regular" aria-hidden="true" />
                          <span>飯店座標</span>
                        </button>
                      )}
                      <a
                        href={buildWalkUrl(stay)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
                      >
                        <span>步行路線</span>
                        <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                      </a>
                      <a
                        href={stay.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
                      >
                        <span>Booking.com</span>
                        <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                      </a>
                    </div>
                    <button
                      type="button"
                      className="ledger-jump-btn"
                      onClick={() => onJumpToDay(STAY_CHECKIN_DAY[code] ?? 1)}
                    >
                      <span>入住日行程</span>
                      <ArrowRight size={14} weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : activeTab === 'meals' ? (
          <div className="meals-panel">
            <div className="city-filter-bar" role="group" aria-label="依城市篩選餐廳">
              {CITY_FILTERS.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`filter-chip ${cityFilter === city ? 'is-active' : ''}`}
                  aria-pressed={cityFilter === city}
                  onClick={() => setCityFilter(city)}
                >
                  {city}
                </button>
              ))}
            </div>

            <div className="meals-grid">
              {mealEntries.map((meal) => {
                const placeId = MEAL_TO_PLACE_ID[meal.code];
                return (
                  <article key={meal.code} className="meal-ledger-card dossier-item">
                    {(meal.dishPhoto || meal.venuePhoto) && (
                      <div className="meal-dual-media">
                        {meal.dishPhoto && (
                          <figure className="meal-photo-tile">
                            <img
                              src={meal.dishPhoto}
                              alt={`${meal.name} 招牌餐點`}
                              width="480"
                              height="320"
                              loading="lazy"
                            />
                            <span>招牌餐點</span>
                          </figure>
                        )}
                        {meal.venuePhoto && (
                          <figure className="meal-photo-tile">
                            <img
                              src={meal.venuePhoto}
                              alt={`${meal.name} 餐廳實景`}
                              width="480"
                              height="320"
                              loading="lazy"
                            />
                            <span>餐廳環境</span>
                          </figure>
                        )}
                      </div>
                    )}
                    <div className="meal-card-meta">
                      <span className="meal-city-badge">{meal.city}</span>
                      <span className="meal-when">{meal.when}</span>
                    </div>
                    <h3>{meal.name}</h3>
                    <p>{meal.info}</p>
                    {meal.dishes && meal.dishes.length > 0 && (
                      <div className="meal-dishes-box">
                        <span className="meal-dishes-title">必點推薦餐點</span>
                        <ul className="meal-dishes-list">
                          {meal.dishes.map((dish) => (
                            <li key={dish.name}>
                              <strong>{dish.name}</strong>
                              <span>{dish.note}</span>
                            </li>
                          ))}
                        </ul>
                        {meal.orderTip && (
                          <p className="meal-order-tip">
                            <strong>點餐秘訣：</strong>
                            {meal.orderTip}
                          </p>
                        )}
                      </div>
                    )}
                    <div className="meal-card-links">
                      {placeId && onOpenPlaceInGoogleMap && (
                        <button
                          type="button"
                          className="copy-address-btn is-accent"
                          onClick={() => onOpenPlaceInGoogleMap(placeId)}
                        >
                          <MapPinLine size={13} weight="regular" aria-hidden="true" />
                          <span>地圖座標</span>
                        </button>
                      )}
                      <a
                        href={meal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
                      >
                        <span>官網</span>
                        <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                      </a>
                      <a
                        href={googleMapSearch(`${meal.name} ${meal.city}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
                      >
                        <MapPin size={13} weight="regular" aria-hidden="true" />
                        <span>導航</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="souvenirs-panel">
            {/* Practical Customs, Tax-Free & Holiday Closure Cheat Sheet */}
            <div className="souvenir-guide-grid">
              {SOUVENIR_GUIDES.map((g) => (
                <div key={g.title} className="souvenir-guide-box">
                  <div className="sgb-head">
                    <Info size={16} weight="bold" aria-hidden="true" />
                    <strong>{g.title}</strong>
                  </div>
                  <p>{g.text}</p>
                </div>
              ))}
            </div>

            <div className="city-filter-bar" role="group" aria-label="依國家篩選伴手禮">
              {SOUVENIR_COUNTRIES.map((country) => (
                <button
                  key={country}
                  type="button"
                  className={`filter-chip ${souvenirCountry === country ? 'is-active' : ''}`}
                  aria-pressed={souvenirCountry === country}
                  onClick={() => setSouvenirCountry(country)}
                >
                  {country}
                </button>
              ))}
            </div>

            <div className="souvenirs-grid">
              {souvenirEntries.map((item) => (
                <article key={item.id} className="souvenir-card dossier-item">
                  <div className="souvenir-card-top">
                    <span className="meal-city-badge">
                      {item.country} · {item.city}
                    </span>
                    <span className="souvenir-luggage-pill">
                      <SuitcaseRolling size={12} weight="bold" aria-hidden="true" />
                      <span>{item.luggage}</span>
                    </span>
                  </div>

                  <h3>{item.name}</h3>
                  <small className="souvenir-en">{item.en}</small>
                  <p className="souvenir-price">{item.price}</p>

                  <div className="souvenir-where-box">
                    <div>
                      <strong>順路採買：</strong>
                      <span>{item.where}</span>
                    </div>
                    <div>
                      <strong>建議時機：</strong>
                      <span>{item.dayHint}</span>
                    </div>
                  </div>

                  <p className="souvenir-tip">{item.tip}</p>

                  <div className="souvenir-card-foot">
                    <a
                      href={googleMapSearch(item.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-ext-link"
                    >
                      <MapPin size={13} weight="fill" aria-hidden="true" />
                      <span>Google Maps 採買點</span>
                      <ArrowSquareOut size={12} weight="regular" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
