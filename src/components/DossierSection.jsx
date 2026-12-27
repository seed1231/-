import { DiningPlan } from './DiningPlan';
import { GuideLabels } from './GuideLabels';
import { useCompactLayout } from '../hooks/useCompactLayout';
import { EXTRA_MEALS, OTHER_VENUES } from '../data/extraMeals';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  ArrowSquareOut,
  Bed,
  ChartPieSlice,
  ForkKnife,
  Footprints,
  Gift,
  Info,
  MapPin,
  MapPinLine,
  Medal,
  Star,
  SuitcaseRolling,
} from '@phosphor-icons/react';
import { MEALS, MEAL_CITIES, STAYS } from '../data/tripData';
import {
  LUXURY_BAGS,
  LUXURY_BAG_NOTES,
  MAGNET_TIPS,
  magnetsForTrip,
  SCENIC_MAGNETS,
  SOUVENIRS,
  SOUVENIR_COUNTRIES,
  SOUVENIR_GUIDES,
} from '../data/souvenirs';
import { MICHELIN_CITIES, MICHELIN_GUIDES, MICHELIN_RESTAURANTS } from '../data/michelin';
import { STAY_TO_PLACE_ID } from '../data/geoPlaces';
import { buildWalkUrl } from './StayCard';
import { BudgetVisualizer } from './BudgetVisualizer';
import { PackingPanel } from './PackingPanel';

gsap.registerPlugin(useGSAP);

const STAY_CHECKIN_DAY = {
  V1: 1,
  B1: 4,
  P1: 8,
  C1: 13,
  S1: 14,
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

function CityPicker({ entries, value, onChange, label }) {
  const cities = [...new Set(entries.map(entry => entry.city).filter(Boolean))];
  return (
    <div className="food-cities" role="group" aria-label={label}>
      {['全部', ...cities].map(city => (
        <button type="button" key={city} aria-pressed={city === value}
          onClick={event => {
            const group = event.currentTarget.parentElement;
            const start = group.parentElement.getBoundingClientRect().top;
            if (start < 0) group.parentElement.scrollIntoView({ block: 'start' });
            onChange(city);
          }}>
          {city} <span>{city === '全部' ? entries.length : entries.filter(e => e.city === city).length}</span>
        </button>
      ))}
    </div>
  );
}

export function DossierSection({
  getCurrentDay,
  tripState,
  lakeCruise = tripState?.lakeCruise,
  targetId,
  activeTab: controlledTab,
  onTabChange,
  onJumpToDay,
  onOpenPlaceInGoogleMap,
  packingState,
  reducedMotion,
}) {
  const compact = useCompactLayout();
  const [internalTab, setInternalTab] = useState('stays');
  const activeTab = controlledTab || internalTab;
  const setActiveTab = (next) => {
    setInternalTab(next);
    onTabChange?.(next);
  };
  const [cityFilter, setCityFilter] = useState('全部');
  const [michelinCity, setMichelinCity] = useState('全部');
  const [souvenirCountry, setSouvenirCountry] = useState('全部');
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const target = targetId && document.getElementById(targetId);
    if (!target) return;
    const details = target.closest('details');
    if (details) details.open = true;
    const picker = sectionRef.current.querySelector('.food-cities');
    const header = document.querySelector('.site-header');
    const offset = (header?.offsetHeight || 0) + (picker?.offsetHeight || 0) + 12;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'instant' });
  }, [targetId]);

  const stayEntries = useMemo(() => Object.entries(STAYS), []);
  const allMeals = useMemo(() => {
    return Object.entries({ ...MEALS, ...EXTRA_MEALS })
      .map(([code, meal]) => ({
        code,
        city: MEAL_CITIES[code[0]] || '',
        ...meal,
      }));
  }, []);
  const mealEntries = allMeals.filter(m => cityFilter === '全部' || m.city === cityFilter);

  const michelinEntries = useMemo(
    () =>
      michelinCity === '全部'
        ? MICHELIN_RESTAURANTS
        : MICHELIN_RESTAURANTS.filter((m) => m.city === michelinCity),
    [michelinCity]
  );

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
    { scope: sectionRef, dependencies: [activeTab, cityFilter, michelinCity, souvenirCountry, reducedMotion] }
  );

  return (
    <section id="dossier" ref={sectionRef} className="dossier-section page-view-padded" aria-labelledby="dossier-title">
      <div className="shell">
        <div className="dossier-header">
          <div>
            <h1 id="dossier-title" className="section-title">
              住宿、美食、採買與旅費檔案
            </h1>
            <p className="section-sub">
              19 晚住宿、{allMeals.length} 間沿途餐館與備案、{MICHELIN_RESTAURANTS.length} 間精選餐廳及 {OTHER_VENUES.length} 個點心與備選地點。日期為主線建議，換日、節假日與實際訂位請另查。
            </p>
          </div>

          <div className="dossier-tabs" role="tablist" aria-label="切換住宿、餐飲、米其林、伴手禮、旅費分析或攜帶清單">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'stays'}
              className={`dossier-tab ${activeTab === 'stays' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('stays')}
            >
              <Bed size={16} weight="regular" aria-hidden="true" />
              <span>{compact ? '住宿' : <>精選住宿（6）</>}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'meals'}
              className={`dossier-tab ${activeTab === 'meals' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('meals')}
            >
              <ForkKnife size={16} weight="regular" aria-hidden="true" />
              <span>{compact ? '順路餐桌' : <>順路餐桌（27）</>}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'michelin'}
              className={`dossier-tab ${activeTab === 'michelin' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('michelin')}
            >
              <Medal size={16} weight="regular" aria-hidden="true" />
              <span>{compact ? '精選餐廳' : <>精選餐廳（{MICHELIN_RESTAURANTS.length}）</>}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'souvenirs'}
              className={`dossier-tab ${activeTab === 'souvenirs' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('souvenirs')}
            >
              <Gift size={16} weight="regular" aria-hidden="true" />
              <span>{compact ? '伴手禮' : <>伴手禮・買包・磁鐵（{SOUVENIRS.length + LUXURY_BAGS.length + SCENIC_MAGNETS.length}）</>}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'budget'}
              className={`dossier-tab ${activeTab === 'budget' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('budget')}
            >
              <ChartPieSlice size={16} weight="regular" aria-hidden="true" />
              <span>{compact ? '旅費' : <>總旅費分析</>}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'packing'}
              className={`dossier-tab ${activeTab === 'packing' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('packing')}
            >
              <SuitcaseRolling size={16} weight="regular" aria-hidden="true" />
              <span>{compact ? '行李清單' : <>攜帶與備註（{packingState ? `${packingState.stats.done}/${packingState.stats.total}` : '28'}）</>}</span>
            </button>
          </div>
        </div>

        {activeTab === 'stays' ? (
          <div className="stays-ledger">
            {stayEntries.map(([code, stay], idx) => {
              const isBooked = stay.name.includes('已訂');
              const isNonRefundable = stay.info.includes('不可退款');
              const placeId = STAY_TO_PLACE_ID[code];
              return (
                <article id={`stay-${code}`} key={code} className="stay-ledger-card dossier-item">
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
                      {isBooked ? '已確認訂房 ✅' : isNonRefundable ? '不可退款方案' : '取消條件依訂單'}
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
                        <span>住宿資訊</span>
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
            {compact && <CityPicker entries={allMeals} value={cityFilter} onChange={setCityFilter} label="依城市篩選順路餐桌" />}
            {!compact && <div className="city-filter-bar" role="group" aria-label="依城市篩選餐廳">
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
            </div>}

            <details className="trip-tickets">
              <summary>甜點、咖啡與備選地點（8）</summary>
              {OTHER_VENUES.map(v => <p id={`venue-${v.i}`} key={v.name}><a href={v.url} target="_blank" rel="noopener noreferrer">{v.name} ↗</a> {v.note}</p>)}
            </details>
            <div className="meals-grid">
              {mealEntries.map((meal) => {
                const placeId = MEAL_TO_PLACE_ID[meal.code];
                return (
                  <article id={`meal-${meal.code}`} key={meal.code} className="meal-ledger-card dossier-item">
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
                    <GuideLabels codes={[meal.code]} />
                    <p>{meal.info}</p>
                    <DiningPlan code={meal.code} />
                    {meal.dishes && meal.dishes.length > 0 && (
                      <div className="meal-dishes-box">
                        <span className="meal-dishes-title">推薦餐點與參考價</span>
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
                        <span>店家資訊</span>
                        <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                      </a>
                      <a
                        href={googleMapSearch(meal.mapQuery || `${meal.name} ${meal.city}`)}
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
        ) : activeTab === 'michelin' ? (
          <div className="michelin-panel">
            {compact && <CityPicker entries={MICHELIN_RESTAURANTS} value={michelinCity} onChange={setMichelinCity} label="依城市篩選精選餐廳" />}
            <div className="souvenir-guide-grid">
              {MICHELIN_GUIDES.map((g) => (
                <div key={g.title} className="souvenir-guide-box michelin-guide-box">
                  <div className="sgb-head">
                    <Medal size={16} weight="fill" aria-hidden="true" />
                    <strong>{g.title}</strong>
                  </div>
                  <p>{g.text}</p>
                </div>
              ))}
            </div>

            {!compact && <div className="city-filter-bar" role="group" aria-label="依城市篩選米其林餐廳">
              {MICHELIN_CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`filter-chip ${michelinCity === city ? 'is-active' : ''}`}
                  aria-pressed={michelinCity === city}
                  onClick={() => setMichelinCity(city)}
                >
                  {city}
                </button>
              ))}
            </div>}

            <div className="michelin-grid">
              {michelinEntries.map((item) => (
                <article id={`mich-${item.id}`} key={item.id} className="michelin-card dossier-item">
                  {(item.photo || item.venuePhoto) && (
                    item.photo && item.venuePhoto ? (
                      <div className="meal-dual-media">
                        <figure className="meal-photo-tile">
                          <img src={item.photo} alt={`${item.name} 招牌餐點`} width="400" height="280" loading="lazy" />
                          <span>招牌餐點</span>
                        </figure>
                        <figure className="meal-photo-tile">
                          <img src={item.venuePhoto} alt={`${item.name} 餐廳實景`} width="400" height="280" loading="lazy" />
                          <span>餐廳實景</span>
                        </figure>
                      </div>
                    ) : (
                      <figure className="dossier-card-media michelin-card-media">
                        <img
                          src={item.photo || item.venuePhoto}
                          alt={`${item.name} 招牌料理實景`}
                          width="640"
                          height="420"
                          loading="lazy"
                        />
                      </figure>
                    )
                  )}
                  <div className="michelin-card-top">
                    <div className="michelin-badges-left">
                      <span className="meal-city-badge">
                        {item.city} · {item.country}
                      </span>
                      <span className="michelin-award-pill">
                        <Medal size={12} weight="fill" aria-hidden="true" />
                        <span>{item.award}</span>
                      </span>
                    </div>
                    {item.rating && <span className="michelin-rating-pill">
                      <Star size={12} weight="fill" aria-hidden="true" />
                      <span>{item.rating}</span>
                    </span>}
                  </div>

                  <h3>{item.name}</h3>
                  <small className="souvenir-en">{item.subtitle}</small>
                  <p className="souvenir-price">{item.price}</p>

                  <div className="souvenir-where-box">
                    <div>
                      <strong>預約方式：</strong>
                      <span>{item.bookingEase}</span>
                    </div>
                    <div>
                      <strong>營業時間：</strong>
                      <span>{item.hoursNote}</span>
                    </div>
                    <div>
                      <strong>大眾交通：</strong>
                      <span>{item.transitTip}</span>
                    </div>
                    <div>
                      <strong>建議安排：</strong>
                      <span>{item.dayHint}</span>
                    </div>
                  </div>

                  <div className="meal-dishes-box">
                    <span className="meal-dishes-title">推薦餐點與參考價</span>
                    <ul className="meal-dishes-list">
                      {item.dishes.map((dish) => (
                        <li key={dish.name}>
                          <strong>{dish.name}</strong>
                          <span>{dish.note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="souvenir-tip michelin-tip">{item.tip}</p>
                  <DiningPlan code={item.id} />

                  <div className="michelin-card-foot">
                    <div className="ledger-links">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
                      >
                        <span>店家資訊</span>
                        <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                      </a>
                      <a
                        href={googleMapSearch(item.mapQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
                      >
                        <MapPin size={13} weight="fill" aria-hidden="true" />
                        <span>導航</span>
                      </a>
                    </div>
                    {item.dayNumber && onJumpToDay && (
                      <button
                        type="button"
                        className="ledger-jump-btn"
                        onClick={() => onJumpToDay(item.dayNumber)}
                      >
                        <span>該日行程</span>
                        <ArrowRight size={14} weight="regular" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : activeTab === 'budget' ? (
          <div id="dossier-budget" className="budget-tab-panel dossier-item">
            <BudgetVisualizer lakeCruise={lakeCruise} reducedMotion={reducedMotion} />
          </div>
        ) : activeTab === 'packing' && packingState ? (
          <PackingPanel getCurrentDay={getCurrentDay} packingState={packingState} />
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
                  {item.photo && (
                    <figure className="dossier-card-media souvenir-photo">
                      <img
                        src={item.photo}
                        alt={`${item.name} 參考實景`}
                        width="640"
                        height="380"
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  )}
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

            {/* Vienna Golden U-Walk Luxury & Accessible-Luxury Bag Recommendations + Tax-Free Notes */}
            <section className="luxury-bags-section" aria-labelledby="luxury-bags-title">
              <div className="luxury-bags-head">
                <div>
                  <span className="sp-en-kicker">VIENNA KOHLMARKT · GRABEN · STEFFL · SPITTELBERG</span>
                  <h2 id="luxury-bags-title">維也納輕奢包款推薦（{LUXURY_BAGS.length} 品牌）・歐元定價＆退稅備註</h2>
                  <p>
                    以下品牌僅供比價。4/26 精品街、4/27 Mariahilfer Straße，4/28 選去 STEFFL 以 Jellycat 為主。商品價格及退稅依實際結帳為準。
                  </p>
                </div>
              </div>

              <div className="souvenir-guide-grid">
                {LUXURY_BAG_NOTES.map((n) => (
                  <div key={n.title} className="souvenir-guide-box is-bag-note">
                    <div className="sgb-head">
                      <Info size={16} weight="bold" aria-hidden="true" />
                      <strong>{n.title}</strong>
                    </div>
                    <p>{n.text}</p>
                  </div>
                ))}
              </div>

              <div className="luxury-bags-grid">
                {LUXURY_BAGS.map((b) => (
                  <article id={`bag-${b.id}`} key={b.id} className="luxury-bag-card dossier-item">
                    {b.photo && (
                      <figure className="dossier-card-media bag-photo">
                        <img
                          src={b.photo}
                          alt={`${b.brand} 包款與專櫃參考`}
                          width="640"
                          height="380"
                          loading="lazy"
                          decoding="async"
                        />
                      </figure>
                    )}
                    <div className="souvenir-card-top">
                      <span className="meal-city-badge">{b.tier}</span>
                      <span className="bag-hours-pill">{b.hours.split('｜')[0]}</span>
                    </div>

                    <h3>{b.brand}</h3>
                    <small className="bag-addr">{b.address}</small>

                    <ul className="bag-models-list">
                      {b.models.map((m) => (
                        <li key={m.name}>
                          <div className="bml-top">
                            <strong>{m.name}</strong>
                            <span className="bml-eur">{m.eur}</span>
                          </div>
                          <div className="bml-compare">
                            <small className="bml-twd">{m.twdAfterTax}</small>
                            {m.twdTaiwan && <small className="bml-tw-ref">{m.twdTaiwan}</small>}
                          </div>
                          {m.diff && <span className="bml-diff-pill">{m.diff}</span>}
                        </li>
                      ))}
                    </ul>

                    <p className="souvenir-tip">{b.tip}</p>

                    <div className="souvenir-card-foot">
                      <a
                        href={googleMapSearch(b.mapQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-ext-link"
                      >
                        <MapPin size={13} weight="fill" aria-hidden="true" />
                        <span>Google Maps 專櫃位置</span>
                        <ArrowSquareOut size={12} weight="regular" aria-hidden="true" />
                      </a>
                      {onJumpToDay && (
                        <button
                          type="button"
                          className="ledger-jump-btn"
                          onClick={() => onJumpToDay(18)}
                        >
                          <span>備選店家</span>
                          <ArrowRight size={13} weight="regular" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Scenic Fridge Magnets Collection Guide */}
            <section className="luxury-bags-section" aria-labelledby="scenic-magnets-title">
              <div className="luxury-bags-head">
                <div>
                  <span className="sp-en-kicker">SCENIC FRIDGE MAGNETS · 9 COLLECTIBLE STOPS</span>
                  <h2 id="scenic-magnets-title">風景區必收冰箱磁鐵精選指南（{SCENIC_MAGNETS.length} 處）</h2>
                  <p>
                    嚴選中歐 22 日最具收藏價值的 9 大風景區代表磁鐵——跳過 €2 易斷廉價樹脂款，直接鎖定手工彩繪陶瓷、博物館金箔琺瑯與德國原木雷射多層雕刻款！
                  </p>
                </div>
              </div>

              <div className="souvenir-guide-grid">
                {MAGNET_TIPS.map((t) => (
                  <div key={t.title} className="souvenir-guide-box">
                    <div className="sgb-head">
                      <Info size={16} weight="bold" aria-hidden="true" />
                      <strong>{t.title}</strong>
                    </div>
                    <p>{t.text}</p>
                  </div>
                ))}
              </div>

              <div className="souvenirs-grid">
                {magnetsForTrip(tripState ?? { lakeCruise }).map((m) => (
                  <article id={`mag-${m.id}`} key={m.id} className="souvenir-card dossier-item">
                    {m.photo && (
                      <figure className="dossier-card-media magnet-photo">
                        <img
                          src={m.photo}
                          alt={`${m.spot} 風景區磁鐵參考景致`}
                          width="640"
                          height="380"
                          loading="lazy"
                          decoding="async"
                        />
                      </figure>
                    )}
                    <div className="souvenir-card-top">
                      <span className="meal-city-badge">{m.spot}</span>
                      <span className="bag-hours-pill">{m.material}</span>
                    </div>

                    <h3>{m.title}</h3>
                    <p className="souvenir-price">{m.price}</p>

                    <div className="souvenir-where-box">
                      <div>
                        {m.dayIndex === null ? (
                          <><strong>收藏參考</strong><span>{m.skipped}</span></>
                        ) : (
                          <><strong>採買地點</strong><span>{m.where}</span></>
                        )}
                      </div>
                    </div>

                    <p className="souvenir-tip">{m.tip}</p>

                    {m.dayIndex !== null && onJumpToDay && (
                      <div className="souvenir-card-foot">
                        <button
                          type="button"
                          className="ledger-jump-btn"
                          onClick={() => onJumpToDay(m.dayIndex)}
                        >
                          <span>前往 D{m.dayIndex + 1}（{m.date}）行程</span>
                          <ArrowRight size={13} weight="regular" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </section>
  );
}
