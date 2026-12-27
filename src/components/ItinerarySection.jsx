import { BR65, BR66, tpeDesk, vieService } from '../data/flights.js';
import { useMapRoutes, ShoppingMapOption } from './ShoppingMap';
import { DiningPlan } from './DiningPlan';
import { GuideLabels } from './GuideLabels';
import { useCompactLayout } from '../hooks/useCompactLayout';
import { MobileDayControls } from './MobileDayControls';
import { boatFareTWD } from '../data/serviceSources';
import { CutoffGuide, SlotDetail, TimeMargins } from './TimeMargins';
import { TicketLinks } from './TicketLinks';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowsLeftRight,
  ArrowSquareOut,
  Camera,
  CaretDown,
  CaretLeft,
  CaretRight,
  Compass,
  ForkKnife,
  MapPin,
  Train,
  VideoCamera,
} from '@phosphor-icons/react';
import {
  DAYS,
  MEALS,
  MEAL_CITIES,
  STAYS,
} from '../data/tripData';
import { DAILY_LANDMARKS, LANDMARKS, PHOTOS } from '../data/media';
import { resolveMealByCode } from '../data/michelin';
import { getSlotPhotoGuide, PHOTO_TAG_META } from '../data/photoSpots';
import { DateNavigator } from './DateNavigator';
import { TransportPlanner } from './TransportPlanner';
import { StayCard } from './StayCard';
import { DayMiniGoogleMap } from './DayMiniGoogleMap';
import { DayRouteDiagram } from './DayRouteDiagram';
import {
  ALTERNATE_SALZBURG_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
} from '../data/geoPlaces';

gsap.registerPlugin(useGSAP);

function renderBoldText(text) {
  const parts = String(text).split(/\*\*([^*]+)\*\*/g);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? <strong key={idx}>{part}</strong> : <span key={idx}>{part}</span>
  );
}

function googleMapSearch(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function ItinerarySection({
  initialPanel, initialTime,
  dayIndex,
  activeDay,
  activeBodyIndex,
  tripState,
  getCurrentDay,
  getLandmarkNote,
  onSelectDay,
  onToggleSwap,
  onToggleAlternate,
  onToggleLakeCruise,
  onToggleKarlovyVary,
  onTimeChange,
  onFocusCityInAtlas,
  onOpenPlaceInGoogleMap,
  onAnnounce,
  reducedMotion,
}) {
  const stageRef = useRef(null);
  const gmapSidebarRef = useRef(null);
  const mapRoutes = useMapRoutes(activeDay.earlyShopping);
  const [mapStepIdx, setMapStepIdx] = useState(0);
  const [mapViewMode, setMapViewMode] = useState('pin'); // 'pin' | 'route'
  const compact = useCompactLayout();
  const [preferredPanel, setActivePanel] = useState(initialPanel ?? null);
  const activePanel = compact ? preferredPanel ?? 'hourly'
    : !preferredPanel || preferredPanel === 'map' ? 'route' : preferredPanel;

  useLayoutEffect(() => {
    if (compact) {
      window.history.replaceState({ ...window.history.state, panel: activePanel }, '');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [compact, activePanel, dayIndex]);

  useLayoutEffect(() => {
    if (!initialTime) return;
    const slot = [...stageRef.current.querySelectorAll('.hourly-time')].find(el => el.dateTime === initialTime);
    const guide = slot?.parentElement.querySelector('details.photo-fold');
    if (guide) guide.open = true;
    slot?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [initialTime]);

  useEffect(() => {
    setMapStepIdx(0);
    setMapViewMode('pin');
  }, [mapRoutes, activeBodyIndex, tripState.alternate, tripState.karlovyVary]);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.fromTo(
        '.day-animate',
        { opacity: 0.2, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.03,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
      gsap.fromTo(
        '.hourly-item',
        { opacity: 0.25, x: -6 },
        {
          opacity: 1,
          x: 0,
          duration: 0.28,
          stagger: 0.02,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    },
    {
      scope: stageRef,
      dependencies: [
        dayIndex,
        tripState.swapped,
        tripState.alternate,
        tripState.karlovyVary,
        reducedMotion,
      ],
    }
  );

  const isAltSalzburg = tripState.alternate && activeBodyIndex === 15;
  const isKarlovyVary = Boolean(tripState.karlovyVary) && activeBodyIndex === 12;

  const dayMapPlaces = useMemo(() => {
    const ids = isAltSalzburg
      ? ALTERNATE_SALZBURG_PLACE_IDS
      : isKarlovyVary
        ? KARLOVY_VARY_PLACE_IDS
        : mapRoutes[activeDay.plan] || ['wien-hbf'];
    return ids.map((id) => GEO_PLACES[id]).filter(Boolean);
  }, [mapRoutes, activeDay.plan, activeBodyIndex, isAltSalzburg, isKarlovyVary]);

  const handleDiagramSelectStop = (idx) => {
    setMapStepIdx(idx);
    setMapViewMode('pin');
    if (compact) return setActivePanel('map');
    if (window.innerWidth < 1024 && gmapSidebarRef.current) {
      gmapSidebarRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleDiagramSelectLeg = (targetStopIdx) => {
    setMapStepIdx(targetStopIdx);
    setMapViewMode('route');
    if (compact) return setActivePanel('map');
    if (window.innerWidth < 1024 && gmapSidebarRef.current) {
      gmapSidebarRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };
  const home = activeDay.stay ? STAYS[activeDay.stay] : null;
  const [time, routeTitle, routeNote, status] = activeDay.summary;
  const schedule = activeDay.timeline;
  const bodyDayId = DAYS[activeBodyIndex].id;

  const refBlocks = activeDay.blocks;

  const featuredCity =
    isAltSalzburg
      ? '薩爾茲堡'
      : isKarlovyVary
        ? '卡羅維瓦利'
        : DAILY_LANDMARKS[activeBodyIndex] ||
          (LANDMARKS[activeDay.city] ? activeDay.city : '維也納');
  const featuredLandmark = LANDMARKS[featuredCity];
  const featuredPhoto = featuredLandmark ? PHOTOS[featuredLandmark.photoIndex] : null;
  const ATLAS_CITY_SET = new Set(['維也納', '布達佩斯', '薩爾茲堡', '庫倫洛夫', '布拉格', '國王湖', '哈修塔特']);
  const atlasCity =
    isAltSalzburg
      ? '薩爾茲堡'
      : isKarlovyVary
        ? '布拉格'
        : ATLAS_CITY_SET.has(activeDay.city)
          ? activeDay.city
          : activeDay.city === '瓦豪河谷'
            ? '維也納'
            : '維也納';

  return (
    <section
      id="itinerary"
      className="itinerary-section itinerary-page-view"
      aria-labelledby={compact ? 'day-title' : 'itinerary-title'}
    >
      {compact ? (
        <MobileDayControls dayIndex={dayIndex} getCurrentDay={getCurrentDay} onSelectDay={onSelectDay}
          panel={activePanel} onPanelChange={setActivePanel} />
      ) : <DateNavigator
        dayIndex={dayIndex}
        getCurrentDay={getCurrentDay}
        onSelectDay={(idx) => onSelectDay(idx)}
      />}

      <div ref={stageRef} className="shell itinerary-grid">
        {/* Main Editorial Journal Column */}
        <article className="day-main">
          <header className="day-masthead day-animate">
            <div className="day-masthead-top">
              <div className="day-meta-line">
                <span className="day-badge-num">DAY {String(dayIndex + 1).padStart(2, '0')}</span>
                <span className="day-date-text">
                  {activeDay.day} · 週{activeDay.weekday} · {isAltSalzburg ? '薩爾茲堡' : activeDay.city}
                </span>
              </div>

              <div className="day-prev-next" role="group" aria-label="切換前後一天">
                <button
                  type="button"
                  className="day-nav-pill"
                  disabled={dayIndex <= 0}
                  onClick={() => onSelectDay(Math.max(0, dayIndex - 1))}
                >
                  <CaretLeft size={15} weight="bold" aria-hidden="true" />
                  <span>前一日</span>
                </button>
                <button
                  type="button"
                  className="day-nav-pill"
                  disabled={dayIndex >= DAYS.length - 1}
                  onClick={() => onSelectDay(Math.min(DAYS.length - 1, dayIndex + 1))}
                >
                  <span>次一日</span>
                  <CaretRight size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
            {compact && <p className="mobile-city">{isAltSalzburg ? '薩爾茲堡' : activeDay.city} · 當地時間</p>}
            <h1 id="day-title" className="day-title" tabIndex={-1}>
              {activeDay.title}
            </h1>
          </header>

          {/* Compact Google Material 3 Transport Summary Bar */}
          {(!compact || activePanel !== 'map') && <section className="transport-card is-compact day-animate" aria-label="今日交通摘要">
            <div className="transport-card-top">
              <span className="transport-label">
                <Train size={15} weight="regular" aria-hidden="true" />
                <span>{time} · {routeTitle}</span>
              </span>
              <span className={`status-tag ${status.includes('待確認') ? 'is-pending' : ''}`}>
                {status}
              </span>
            </div>
            <p className="transport-note">
              {routeNote}
              {dayIndex === 0 || dayIndex === 20 ? ' · 隔日抵達（+1 日）' : ''}
            </p>
          </section>}

          {activeBodyIndex === 17 && (
            <div className="weather-notice" role="region" aria-label="湖區回程選擇">
              <div className="weather-notice-copy">
                <strong>{tripState.lakeCruise ? '主線搭船・預算已含兩人船票' : '直返備案・雙人預算已減'} NT${boatFareTWD * 2}</strong>
                <p>{tripState.lakeCruise
                  ? '13:30 從聖吉爾根搭船，14:15 抵聖沃夫岡 Markt。17:15 搭 546，晚餐後 18:11 轉 150。'
                  : '14:00 回聖吉爾根車站，15:04 搭 150 直返，15:56 到薩爾茲堡。'}</p>
              </div>
              <button type="button" className="btn-secondary" aria-pressed={!!tripState.lakeCruise} onClick={onToggleLakeCruise}>
                {tripState.lakeCruise ? '切換為不搭船' : '恢復搭船主線'}
              </button>
            </div>
          )}
          {compact && activePanel !== 'hourly' && <CutoffGuide day={activeDay} />}
          {(!compact || activePanel === 'hourly') && <TimeMargins day={activeDay} />}
          {(!compact || activePanel === 'notes') && <TicketLinks day={activeDay} />}
          {/* Weather Swap Callout on 5/11 & 5/12 */}
          {(dayIndex === 16 || dayIndex === 17) && (
            <div className="weather-notice day-animate" role="region" aria-label="哈修塔特天氣換日設定">
              <div className="weather-notice-copy">
                <strong>
                  {tripState.swapped ? '湖區行程已換日' : '哈修塔特依天氣彈性換日'}
                </strong>
                <p>
                  {tripState.swapped
                    ? '已互換 5/11 與 5/12。兩日平日表已列，請核對票券改期與臨時異動。十二角峰五月營運待確認。'
                    : '若 5/11 天氣較差、5/12 較晴，可一鍵互換兩日行程（兩日皆純平日！）。'}
                </p>
              </div>
              <button type="button" className="btn-secondary" onClick={onToggleSwap}>
                <ArrowsLeftRight size={15} weight="regular" aria-hidden="true" />
                <span>{tripState.swapped ? '復原換日' : '交換 5/11 與 5/12'}</span>
              </button>
            </div>
          )}

          {/* Optional 5/7 Karlovy Vary Spa Town Switcher */}
          {activeBodyIndex === 12 && (
            <div className="weather-notice day-animate" role="region" aria-label="5/7 行程方案切換">
              <div className="weather-notice-copy">
                <strong>
                  {isKarlovyVary
                    ? '目前選擇：卡羅維瓦利溫泉小鎮一日遊'
                    : '5/7 可選加碼：卡羅維瓦利溫泉小鎮一日遊'}
                </strong>
                <p>
                  {isKarlovyVary
                    ? 'RegioJet 3/5 樣本 08:30 去、16:00 回。5/7 雙程待確認。取得雙程票前保留布拉格訂位。'
                    : '體力充裕想多訪溫泉鄉，可一鍵切換完整時程與地圖座標。'}
                </p>
              </div>
              <button type="button" className="btn-secondary" onClick={onToggleKarlovyVary}>
                <ArrowsLeftRight size={15} weight="regular" aria-hidden="true" />
                <span>{isKarlovyVary ? '切回布拉格市區' : '改走卡羅維瓦利'}</span>
              </button>
            </div>
          )}

          {/* Google Material 3 Segmented Control — Progressive Disclosure (Zero Clutter) */}
          {!compact && <div className="m3-segmented-bar" role="tablist" aria-label="切換今日檢視方式">
            <button
              type="button"
              role="tab"
              aria-selected={activePanel === 'route'}
              className={`m3-seg-btn ${activePanel === 'route' ? 'is-active' : ''}`}
              onClick={() => setActivePanel('route')}
            >
              <span>路線示意圖（{dayMapPlaces.length} 站）</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePanel === 'hourly'}
              className={`m3-seg-btn ${activePanel === 'hourly' ? 'is-active' : ''}`}
              onClick={() => setActivePanel('hourly')}
            >
              <span>逐時行程（{schedule.length} 段）</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePanel === 'notes'}
              className={`m3-seg-btn ${activePanel === 'notes' ? 'is-active' : ''}`}
              onClick={() => setActivePanel('notes')}
            >
              <span>交通與票券詳情</span>
            </button>
          </div>}

          {/* Panel 1: Visual Daily Transit & Sightseeing Route Schematic Diagram */}
          {(activePanel === 'route' || (compact && activePanel === 'map')) && <ShoppingMapOption plan={activeDay.plan} />}
          {activePanel === 'route' && (
            <DayRouteDiagram
              dayLabel={activeDay.day}
              dayTitle={
                activeDay.title
              }
              places={dayMapPlaces}
              activeStepIdx={mapStepIdx}
              activeViewMode={mapViewMode}
              variant="detailed"
              onSelectStop={handleDiagramSelectStop}
              onSelectLeg={handleDiagramSelectLeg}
            />
          )}

          {/* Panel 2: Clean Hourly Schedule Timeline with Dual Food/Venue Visuals */}
          {activePanel === 'hourly' && (
            <div className="timeline-block day-animate">
              <ol className="hourly-list">
                {schedule.map((item, idx) => {
                  const photoGuide = getSlotPhotoGuide(bodyDayId, item.time, {
                    isAltSalzburg,
                    isKarlovyVary,
                  });
                  return (
                  <li key={`${activeDay.id}-${idx}-${item.time}`} className={item.estimated ? "hourly-item estimated" : "hourly-item"}>
                    <time dateTime={item.time} className="hourly-time">
                      {item.estimated && '約'}{item.time}
                    </time>
                    <div className="hourly-content">
                      <h3>{item.title}</h3>
                      <GuideLabels codes={item.meals} />
                      {item.cost && (
                        <span className="hourly-cost-pill">{item.cost}</span>
                      )}
                      <SlotDetail slot={item} />
                      <DiningPlan code={item.meals[0]} />

                      {photoGuide && (
                        <details open={!compact} className="photo-fold">
                          <summary><Camera size={18} /> 拍攝建議 <CaretDown /></summary>
                        <div
                          className={`slot-photo-guide ${photoGuide.photo ? 'has-photo' : ''}`}
                          aria-label="拍攝與 Vlog 建議"
                        >
                          {photoGuide.photo && (
                            <figure className="spg-photo">
                              <img
                                src={photoGuide.photo}
                                alt={`${item.title} 旅拍機位實景參考`}
                                loading="lazy"
                                decoding="async"
                              />
                              <span>機位參考</span>
                            </figure>
                          )}
                          <div className="spg-body">
                            <div className="spg-tags">
                              {photoGuide.tags.map((tag) => {
                                const meta = PHOTO_TAG_META[tag] || { cls: 'is-postcard' };
                                const isVideo = tag === 'Vlog 必錄';
                                return (
                                  <span key={tag} className={`spg-tag ${meta.cls}`}>
                                    {isVideo ? (
                                      <VideoCamera size={11} weight="fill" aria-hidden="true" />
                                    ) : (
                                      <Camera size={11} weight="fill" aria-hidden="true" />
                                    )}
                                    <span>{tag}</span>
                                  </span>
                                );
                              })}
                              {photoGuide.mapQuery && (
                                <a
                                  href={googleMapSearch(photoGuide.mapQuery)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="spg-map-link"
                                >
                                  <MapPin size={11} weight="fill" aria-hidden="true" />
                                  <span>機位導航</span>
                                  <ArrowSquareOut size={11} weight="regular" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                            {photoGuide.spot && (
                              <p className="spg-spot">
                                <strong>推薦機位：</strong>
                                <span>{photoGuide.spot}</span>
                              </p>
                            )}
                            <p className="spg-tip">{photoGuide.tip}</p>
                          </div>
                        </div>
                        </details>
                      )}

                      {item.meals && item.meals.length > 0 && (
                        <div className="hourly-meals">
                          {item.meals.map((code) => {
                            const meal = resolveMealByCode(code, MEALS, MEAL_CITIES, activeDay.city);
                            if (!meal) return null;
                            const city = meal.city || '';
                            return (
                              <div key={code} className="meal-callout">
                                {(meal.dishPhoto || meal.venuePhoto) && (
                                  <div className="meal-dual-media is-mini">
                                    {meal.dishPhoto && (
                                      <figure className="meal-photo-tile">
                                        <img src={meal.dishPhoto} alt={`${meal.name} 招牌餐點`} loading="lazy" />
                                        <span>招牌餐點</span>
                                      </figure>
                                    )}
                                    {meal.venuePhoto && (
                                      <figure className="meal-photo-tile">
                                        <img src={meal.venuePhoto} alt={`${meal.name} 餐廳環境`} loading="lazy" />
                                        <span>餐廳環境</span>
                                      </figure>
                                    )}
                                  </div>
                                )}
                                <div className="meal-callout-top">
                                  <span className="meal-icon" aria-hidden="true">
                                    <ForkKnife size={14} weight="regular" />
                                  </span>
                                  <a
                                    href={meal.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="meal-name-link"
                                  >
                                    {meal.name}
                                    <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                                  </a>
                                </div>
                                <p>{meal.info}</p>
                                {meal.dishes && meal.dishes.length > 0 && (
                                  <div className="meal-dishes-box is-compact">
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
                                <a
                                  href={googleMapSearch(meal.mapQuery || `${meal.name} ${city}`)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="meal-map-link"
                                >
                                  <MapPin size={13} weight="regular" aria-hidden="true" />
                                  <span>Google Maps 位置</span>
                                </a>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </li>
                  );
                })}
              </ol>
            </div>
          )}

          {/* Panel 3: Transport Planner & Reference Details */}
          {activePanel === 'notes' && (
            <div className="notes-panel day-animate">
              {activeDay.source && !isAltSalzburg && (
                <a
                  href={activeDay.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-ext-link transport-source-link"
                  style={{ marginBottom: '1rem' }}
                >
                  <span>查官方班次時刻</span>
                  <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
                </a>
              )}

              <TransportPlanner
                bodyIndex={activeBodyIndex}
                times={tripState.times}
                alternate={tripState.alternate}
                onTimeChange={onTimeChange}
                onToggleAlternate={onToggleAlternate}
              />

              <details className="time-margins"><summary>行程備註與官方來源</summary>
              <ul className="ref-list is-open-panel">
                {refBlocks.map((block, i) => (
                  <li key={i}>
                    <p>{renderBoldText(block.text)}</p>
                    {block.sources && block.sources.length > 0 && (
                      <div className="ref-sources">
                        {block.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-ext-link"
                          >
                            <span>{src.name}</span>
                            <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              </details>
            </div>
          )}
        </article>

        {/* Contextual Sidebar: Direct Google Maps Tour + Tonight's Stay + Landmark */}
        <aside className="day-sidebar">
          {(!compact || activePanel === 'map') && <div ref={gmapSidebarRef} className="day-animate">
            {!compact && activePanel !== 'route' && <ShoppingMapOption plan={activeDay.plan} />}
            <DayMiniGoogleMap
              activeDay={activeDay}
              activeBodyIndex={activeBodyIndex}
              isAltSalzburg={isAltSalzburg}
              isKarlovyVary={isKarlovyVary}
              stepIdx={mapStepIdx}
              viewMode={mapViewMode}
              onStepChange={(idx, nextMode = 'pin') => {
                setMapStepIdx(idx);
                setMapViewMode(nextMode);
              }}
              onExpandFullMap={onOpenPlaceInGoogleMap}
            />
          </div>}

          {home ? (
            <div className="day-animate">
              <StayCard
                stayCode={activeDay.stay}
                stay={home}
                isContinuation={
                  dayIndex > 0 && Boolean(activeDay.stay) && getCurrentDay(dayIndex - 1)?.stay === activeDay.stay
                }
                onOpenPlaceInGoogleMap={onOpenPlaceInGoogleMap}
                onAnnounce={onAnnounce}
              />
            </div>
          ) : (
            <div className="flight-stay-card day-animate">
              <span className="stay-badge">機上過夜 / 返抵家園</span>
              <h3>{dayIndex === 0 ? '長程夜班機飛往維也納' : dayIndex === 20 ? '機上過夜，隔日抵台' : '平安返抵台灣'}</h3>
              <p>
                {dayIndex === 0
                  ? `${BR65.line}（當地時間）。${tpeDesk}`
                  : dayIndex === 20
                    ? `${BR66.line}（當地時間）。07:30 離店，08:23 REX7，預計 09:00 到 T3。人工服務 ${vieService}，請向地勤確認櫃號。`
                    : `BR66 指定日待確認，表定 5/16 ${BR66.arrive} 抵達桃園 T2，入境領箱後步行至 A13，預估 08:00–08:30 到站，依目的地選班。`}
              </p>
            </div>
          )}

          {featuredPhoto && (
            <figure className="sidebar-photo-card day-animate">
              <div className="sidebar-photo-wrap">
                <img
                  src={featuredPhoto.src}
                  alt={featuredPhoto.title}
                  width="640"
                  height="380"
                  loading="lazy"
                />
                <span className="sidebar-photo-city">{featuredCity}</span>
              </div>
              <figcaption>
                <div className="sidebar-photo-info">
                  <strong>{featuredPhoto.title}</strong>
                  <p>{isAltSalzburg || activeDay.plan === 24 ? activeDay.summary[2] : getLandmarkNote(featuredCity)}</p>
                </div>
                <div className="sidebar-photo-footer">
                  <button
                    type="button"
                    className="atlas-fly-btn"
                    onClick={() => onFocusCityInAtlas(atlasCity)}
                  >
                    <Compass size={15} weight="regular" aria-hidden="true" />
                    <span>在 Google 地圖查看 {atlasCity}</span>
                  </button>
                  <a href="#credits" className="credit-mini-link" onClick={e => {
                    e.preventDefault();
                    const credits = document.querySelector('#credits details');
                    if (credits) {
                      credits.open = true;
                      credits.scrollIntoView({ block: 'start' });
                    }
                  }}>
                    圖片來源
                  </a>
                </div>
              </figcaption>
            </figure>
          )}
        </aside>
      </div>
    </section>
  );
}
