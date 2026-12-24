import { useEffect, useRef, useState } from 'react';
import {
  AirplaneTilt,
  ArrowRight,
  ArrowSquareOut,
  Camera,
  Compass,
  ForkKnife,
  MapPin,
  NavigationArrow,
  Printer,
  Train,
  VideoCamera,
} from '@phosphor-icons/react';
import {
  DAYS,
  HOURLY,
  HOURLY_ALTERNATE,
  HOURLY_KARLOVY_VARY,
  MEALS,
  MEAL_CITIES,
  STAYS,
} from '../data/tripData';
import {
  ALTERNATE_SALZBURG_PLACE_IDS,
  DAY_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
  STAY_TO_PLACE_ID,
  buildFullDayGoogleMapsUrl,
} from '../data/geoPlaces';
import { DAILY_LANDMARKS, LANDMARKS, PHOTOS } from '../data/media';
import { resolveMealByCode } from '../data/michelin';
import { PACKING_GROUPS, PACKING_IMPORTANT_NOTES } from '../data/packing';
import { getSlotPhotoGuide, PHOTO_TAG_META } from '../data/photoSpots';

function getDayPhoto(bodyIndex, city, isAltSalzburg, isKarlovyVary) {
  const key = isAltSalzburg
    ? '薩爾茲堡'
    : isKarlovyVary
      ? '卡羅維瓦利'
      : DAILY_LANDMARKS[bodyIndex] || (LANDMARKS[city] ? city : '維也納');
  const landmark = LANDMARKS[key] || LANDMARKS['維也納'];
  return {
    photo: PHOTOS[landmark.photoIndex] || PHOTOS[0],
    label: key,
  };
}

function googleMapSearch(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

// Match a timeline slot to a relevant attraction/transport stop on that day (for inline map jump)
function matchSlotPlace(slot, places) {
  const hay = `${slot.title || ''} ${slot.detail || ''}`.toLowerCase();
  const candidates = places.filter((p) => p.category === 'attraction' || p.category === 'transport');
  for (const p of candidates) {
    const cleanZh = p.name.replace(/\s*\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();
    const tokens = [
      ...cleanZh.split(/[・＆與、\s]+/).filter((t) => t.length >= 2),
      ...(p.en ? p.en.toLowerCase().split(/[\s,]+/).filter((t) => t.length >= 4 && !['vienna', 'prague', 'budapest', 'salzburg', 'austria', 'station'].includes(t)) : []),
    ];
    if (tokens.some((tok) => hay.includes(tok.toLowerCase()))) {
      return p;
    }
  }
  return null;
}

// Identify the exact check-in / hotel arrival slot in a day's schedule (if any)
function findHotelSlotIndex(schedule) {
  const priority = schedule.findIndex((s) => /回飯店入住|入住|抵達\s*B&B|寄放行李|放行李/.test(s.title));
  if (priority >= 0) return priority;
  return -1;
}

const TRANSIT_PASS_CARDS = [
  { city: '奧地利城際＆機場', pass: 'ÖBB App（Railjet 早鳥＋瓦豪區域火車與 DDSG 順流遊船）' },
  { city: '維也納市區', pass: 'WienMobil App（2027 停售 48h／72h！改買 7 日數位 €26.10 ＆ 24h €10.10＋單程 €3.10 最省）' },
  { city: '布達佩斯市區', pass: 'BudapestGO App（72h 交通卡，含 M1/M2/2 號電車/16 號公車）' },
  { city: '國王湖＆百年鹽礦', pass: 'RVO 840 跨境公車一日券 €14.10（上車現金購買）＋ 國王湖電動船 €23.40' },
  { city: '布拉格→CK→薩爾茲堡', pass: '5/8 RegioJet 巴士（提前 3–4 週訂座）＋ 5/9 FlixBus 經 Linz Wissensturm 轉 ÖBB' },
  { city: '布拉格市區', pass: 'PID Lítačka App（72h 交通卡，免費搭全新玻璃車頂佩特任山纜車）' },
];

export function FullTourBrochure({
  tripState,
  getCurrentDay,
  onJumpToDay,
  onOpenPlaceInGoogleMap,
}) {
  const [visibleDay, setVisibleDay] = useState(0);
  const railPillsRef = useRef(null);
  const pillRefs = useRef([]);

  // Exact rAF scroll-spy: deterministically tracks which Day article is currently in view (works on tall mobile cards!)
  useEffect(() => {
    let rafId = 0;
    const syncActiveDay = () => {
      rafId = 0;
      const sections = document.querySelectorAll('.brochure-day-article');
      if (!sections.length) return;
      const anchorY = Math.min(180, window.innerHeight * 0.24);
      let activeIdx = 0;
      sections.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          activeIdx = i;
        }
      });
      setVisibleDay((prev) => (prev === activeIdx ? prev : activeIdx));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncActiveDay);
    };

    syncActiveDay();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Automatically scroll the horizontal Day 1..22 rail so the active day pill is ALWAYS centered and never clipped
  useEffect(() => {
    const rail = railPillsRef.current;
    const activeBtn = pillRefs.current[visibleDay];
    if (!rail || !activeBtn) return;
    // Measure strictly relative to the scrollable rail container using getBoundingClientRect
    const railRect = rail.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const btnLeftInScroll = rail.scrollLeft + (btnRect.left - railRect.left);
    const targetLeft = Math.max(
      0,
      btnLeftInScroll - rail.clientWidth / 2 + btnRect.width / 2
    );
    rail.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, [visibleDay]);

  const scrollToSection = (id, dayIdx) => {
    if (typeof dayIdx === 'number') setVisibleDay(dayIdx);
    const el = document.getElementById(id);
    if (!el) return;
    const railEl = document.getElementById('brochure-daily');
    const railH = railEl ? railEl.getBoundingClientRect().height : 56;
    const top = window.scrollY + el.getBoundingClientRect().top - railH - 14;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <div className="brochure-page page-view-padded">
      {/* 1. Editorial Hero Header (SP Collection inspired) */}
      <section className="brochure-hero">
        <div className="shell brochure-hero-grid">
          <div className="brochure-hero-copy">
            <div className="brochure-hero-badges">
              <span className="brochure-days-pill">22 DAYS</span>
              <span className="brochure-meta-tag">純大眾運輸・奧匈德捷四國</span>
              <span className="brochure-meta-tag">雙人自由行完整手冊</span>
            </div>

            <h1>中歐四國經典慢旅 22 日</h1>
            <p className="brochure-subtitle">
              維也納宮殿・布達佩斯平日溫泉＆多瑙河夜景・布拉格全景纜車・庫倫洛夫童話小鎮・德國國王湖與百年鹽礦・哈修塔特・瓦豪河谷遊船
            </p>

            <div className="brochure-date-bar">
              <div className="brochure-date-item">
                <span>出發日期</span>
                <strong>2027 / 04 / 25（日）</strong>
              </div>
              <div className="brochure-date-divider" aria-hidden="true" />
              <div className="brochure-date-item">
                <span>返國日期</span>
                <strong>2027 / 05 / 16（日）</strong>
              </div>
              <div className="brochure-date-divider" aria-hidden="true" />
              <div className="brochure-date-item">
                <span>含機票 22 日基本總旅費估計</span>
                <strong>約 NT$11.1 萬／人（雙人 $22.3 萬）</strong>
              </div>
            </div>

            <div className="brochure-anchor-actions">
              <button
                type="button"
                className="brochure-anchor-btn"
                onClick={() => scrollToSection('brochure-flights')}
              >
                航班資訊
              </button>
              <button
                type="button"
                className="brochure-anchor-btn"
                onClick={() => scrollToSection('brochure-daily')}
              >
                完整 22 日行程
              </button>
              <button
                type="button"
                className="brochure-anchor-btn"
                onClick={() => scrollToSection('brochure-notes')}
              >
                行前須知與訂房核對
              </button>
              <button
                type="button"
                className="brochure-print-btn"
                onClick={() => window.print()}
              >
                <Printer size={15} weight="regular" aria-hidden="true" />
                <span>列印／存成 PDF</span>
              </button>
            </div>
          </div>

          <figure className="brochure-hero-media">
            <img
              src="./images/hallstatt.webp"
              alt="奧地利哈修塔特湖岸與群山全景"
              width="800"
              height="520"
            />
            <figcaption>
              <span>奧地利・匈牙利・德國・捷克</span>
              <strong>100% 大眾運輸・32 間不重複美食・112 處座標</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Flight Information & Transit Pass Matrix */}
      <section id="brochure-flights" className="brochure-section">
        <div className="shell">
          <div className="brochure-section-head">
            <span className="brochure-en-label">FLIGHT INFORMATION</span>
            <h2>航班與核心交通票券資訊</h2>
          </div>

          <div className="flight-table-card">
            <div className="flight-row is-header" aria-hidden="true">
              <span>航段</span>
              <span>出發機場</span>
              <span>出發日期／時間</span>
              <span>航程</span>
              <span>抵達機場</span>
              <span>抵達日期／時間</span>
            </div>

            <div className="flight-row">
              <span className="flight-leg-badge">去程</span>
              <div className="flight-port">
                <strong>台北桃園 TPE（T2）</strong>
                <small>建議 20:15–20:30 報到</small>
              </div>
              <div className="flight-clock">
                <strong>2027/04/25（日）</strong>
                <span>23:35 起飛</span>
              </div>
              <div className="flight-arrow-cell">
                <AirplaneTilt size={16} weight="fill" aria-hidden="true" />
                <span>直飛（+1 日抵）</span>
              </div>
              <div className="flight-port">
                <strong>維也納 VIE（T3）</strong>
                <small>搭 Railjet 15 分直達 Wien Hbf</small>
              </div>
              <div className="flight-clock">
                <strong>2027/04/26（一）</strong>
                <span>07:05 抵達</span>
              </div>
            </div>

            <div className="flight-row">
              <span className="flight-leg-badge is-return">回程</span>
              <div className="flight-port">
                <strong>維也納 VIE（T3）</strong>
                <small>09:00 前抵航廈先辦歐盟退稅</small>
              </div>
              <div className="flight-clock">
                <strong>2027/05/15（六）</strong>
                <span>12:30 起飛</span>
              </div>
              <div className="flight-arrow-cell">
                <AirplaneTilt size={16} weight="fill" aria-hidden="true" />
                <span>直飛（+1 日抵）</span>
              </div>
              <div className="flight-port">
                <strong>台北桃園 TPE（T2）</strong>
                <small>預留 45–90 分鐘入境領行李</small>
              </div>
              <div className="flight-clock">
                <strong>2027/05/16（日）</strong>
                <span>06:30 抵達</span>
              </div>
            </div>
          </div>

          <div className="brochure-pass-grid">
            {TRANSIT_PASS_CARDS.map((item) => (
              <div key={item.city} className="brochure-pass-chip">
                <strong>{item.city}</strong>
                <span>{item.pass}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Sticky Day 1..22 Quick-Jump Rail (Zero-Clip Auto-Centering Active Day Pill) */}
      <div id="brochure-daily" className="brochure-sticky-rail" role="navigation" aria-label="22 天快速跳轉列">
        <div className="shell brochure-rail-inner">
          <div ref={railPillsRef} className="brochure-rail-pills">
            {DAYS.map((_, idx) => {
              const d = getCurrentDay(idx);
              const active = visibleDay === idx;
              return (
                <button
                  key={d.id}
                  ref={(el) => {
                    pillRefs.current[idx] = el;
                  }}
                  type="button"
                  className={`brochure-day-pill ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={() => scrollToSection(`brochure-day-${idx + 1}`, idx)}
                >
                  <strong>Day {idx + 1}</strong>
                  <small>{d.day}</small>
                  {active && <span className="brochure-pill-city">{d.city}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. All 22 Days Rendered Sequentially on One Editorial Page */}
      <section className="brochure-days-wrap" aria-label="完整 22 天每日行程">
        <div className="shell">
          <div className="brochure-photo-legend" aria-label="拍攝與 Vlog 標註圖例">
            <span className="bpl-title">
              <Camera size={14} weight="bold" aria-hidden="true" />
              <span>行程拍攝建議標註：</span>
            </span>
            <span className="spg-tag is-portrait">旅拍首選</span>
            <span className="spg-tag is-vlog">Vlog 必錄</span>
            <span className="spg-tag is-golden">空景晨光</span>
            <span className="spg-tag is-postcard">明信片機位</span>
            <span className="spg-tag is-night">藍調夜景</span>
            <span className="spg-tag is-caution">拍攝注意</span>
          </div>
          {DAYS.map((_, idx) => {
            const d = getCurrentDay(idx);
            const bodyIndex = DAYS.findIndex((item) => item.title === d.title);
            const isAltSalzburg = tripState.alternate && bodyIndex === 15;
            const isKarlovyVary = Boolean(tripState.karlovyVary) && bodyIndex === 12;

            const schedule = isAltSalzburg
              ? HOURLY_ALTERNATE
              : isKarlovyVary
                ? HOURLY_KARLOVY_VARY
                : HOURLY[DAYS[bodyIndex].id] || [];

            const placeIds = isAltSalzburg
              ? ALTERNATE_SALZBURG_PLACE_IDS
              : isKarlovyVary
                ? KARLOVY_VARY_PLACE_IDS
                : DAY_PLACE_IDS[bodyIndex] || ['wien-hbf'];
            const places = placeIds.map((id) => GEO_PLACES[id]).filter(Boolean);
            const fullDayMapUrl = buildFullDayGoogleMapsUrl(places, 'transit');

            const stay = d.stay ? STAYS[d.stay] : null;

            const [time, routeTitle, routeNote] = isAltSalzburg
              ? ['09:30', '飯店 → 薩爾茲堡老城', '國王湖遇雨備案']
              : isKarlovyVary
                ? ['08:30', '布拉格 Florenc ↔ 卡羅維瓦利溫泉小鎮', 'RegioJet 單程約 2h15m']
                : d.summary;

            const { photo, label: photoLabel } = getDayPhoto(
              bodyIndex,
              d.city,
              isAltSalzburg,
              isKarlovyVary
            );

            return (
              <article
                key={d.id}
                id={`brochure-day-${idx + 1}`}
                data-day-idx={idx}
                className="brochure-day-article"
              >
                {/* Day Header */}
                <header className="brochure-day-head">
                  <div className="brochure-day-num">
                    <span>DAY</span>
                    <strong>{String(idx + 1).padStart(2, '0')}</strong>
                  </div>

                  <div className="brochure-day-title-col">
                    <div className="brochure-day-meta">
                      <span>{d.day}（週{d.weekday}）</span>
                      <span className="brochure-city-badge">
                        {isAltSalzburg ? '薩爾茲堡' : isKarlovyVary ? '卡羅維瓦利' : d.city}
                      </span>
                      <span className="brochure-transit-mini">
                        {time} · {routeTitle}
                      </span>
                    </div>
                    <h3>
                      {isAltSalzburg
                        ? '薩爾茲堡休閒日'
                        : isKarlovyVary
                          ? '卡羅維瓦利溫泉小鎮一日遊（選配方案）'
                          : d.title}
                    </h3>
                  </div>

                  <div className="brochure-day-head-actions">
                    {places.length > 1 && (
                      <a
                        href={fullDayMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brochure-mini-btn is-gold"
                      >
                        <NavigationArrow size={13} weight="fill" aria-hidden="true" />
                        <span>Google 全線</span>
                      </a>
                    )}
                    <button
                      type="button"
                      className="brochure-mini-btn"
                      onClick={() => onJumpToDay(idx)}
                    >
                      <span>互動詳情</span>
                      <ArrowRight size={13} weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </header>

                {/* Two-Column Visual + Hourly Highlights */}
                <div className="brochure-day-body">
                  <figure className="brochure-day-photo">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      width="640"
                      height="380"
                      loading="lazy"
                    />
                    <figcaption>
                      <strong>{photoLabel}</strong>
                      <span>{routeNote || photo.title}</span>
                    </figcaption>
                  </figure>

                  <div className="brochure-schedule-wrap">
                    {(() => {
                      const isContinuationStay =
                        idx > 0 && Boolean(d.stay) && getCurrentDay(idx - 1)?.stay === d.stay;
                      const hotelSlotIdx = stay ? findHotelSlotIndex(schedule) : -1;
                      const renderInlineStay = () => {
                        if (isContinuationStay) {
                          const stayPlaceId = d.stay ? STAY_TO_PLACE_ID[d.stay] : null;
                          return (
                            <div className="bslot-inline-card is-stay is-continuation">
                              <div className="bstay-cont-line">
                                <span className="bstay-cont-name">續住 {stay.name}</span>
                                <span className="bstay-cont-walk">
                                  {stay.station} · {stay.walk}
                                </span>
                                {stayPlaceId && onOpenPlaceInGoogleMap && (
                                  <button
                                    type="button"
                                    className="bslot-pin-btn"
                                    onClick={() => onOpenPlaceInGoogleMap(stayPlaceId)}
                                  >
                                    <MapPin size={12} weight="fill" aria-hidden="true" />
                                    <span>座標</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div className="bslot-inline-card is-stay">
                            <div className="brochure-stay-summary is-horizontal is-minimal">
                              {stay.photo && (
                                <figure className="brochure-stay-thumb is-compact">
                                  <img
                                    src={stay.photo}
                                    alt={`${stay.name} 飯店實景`}
                                    loading="lazy"
                                    decoding="async"
                                  />
                                </figure>
                              )}
                              <div className="bstay-body">
                                <div className="bstay-head">
                                  <strong>{stay.name}</strong>
                                  <span>{stay.dates}</span>
                                </div>
                                <p className="bstay-price">{stay.price}</p>
                                <div className="bstay-key-row">
                                  <span className="bstay-meta">
                                    {stay.station} · {stay.walk}
                                  </span>
                                  <a
                                    href={stay.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-ext-link"
                                  >
                                    <span>住宿官網</span>
                                    <ArrowSquareOut size={12} weight="regular" aria-hidden="true" />
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      };

                      return (
                        <ol className="brochure-schedule-list">
                          {schedule.map((slot, sIdx) => {
                            const slotMeals = (slot.meals || [])
                              .map((code) => resolveMealByCode(code, MEALS, MEAL_CITIES, d.city))
                              .filter(Boolean);
                            const photoGuide = getSlotPhotoGuide(DAYS[bodyIndex].id, slot.time, {
                              isAltSalzburg,
                              isKarlovyVary,
                            });
                            const isHotelSlot = stay && sIdx === hotelSlotIdx;
                            const matchedPlace =
                              !slotMeals.length && !isHotelSlot
                                ? matchSlotPlace(slot, places)
                                : null;

                            const slotTag =
                              slotMeals.length ||
                              /泡麵|午餐|晚餐|早午餐|冰淇淋|星巴克|麥當勞/.test(slot.title)
                                ? { cls: 'is-meal', label: '餐食' }
                                : isHotelSlot
                                  ? { cls: 'is-stay', label: '住宿' }
                                  : matchedPlace?.category === 'attraction'
                                    ? { cls: 'is-spot', label: '景點' }
                                    : matchedPlace?.category === 'transport'
                                      ? { cls: 'is-transit', label: '交通' }
                                      : null;

                            return (
                              <li key={`${d.id}-${sIdx}`}>
                                <time>{slot.time}</time>
                                <div className="bslot-content">
                                  <div className="bslot-head-row">
                                    <strong>
                                      {slotTag && (
                                        <span className={`bslot-tag ${slotTag.cls}`}>
                                          {slotTag.label}
                                        </span>
                                      )}
                                      <span>{slot.title}</span>
                                    </strong>
                                    <div className="bslot-meta-actions">
                                      {slot.cost && (
                                        <span className="bslot-cost-pill">{slot.cost}</span>
                                      )}
                                      {matchedPlace && (
                                        <button
                                          type="button"
                                          className="bslot-pin-btn"
                                          onClick={() => onOpenPlaceInGoogleMap(matchedPlace.id)}
                                        >
                                          <MapPin size={11} weight="fill" aria-hidden="true" />
                                          <span>地圖座標</span>
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                  <p>{slot.detail}</p>

                                  {photoGuide && (
                                    <div
                                      className={`slot-photo-guide is-brochure ${photoGuide.photo ? 'has-photo' : ''}`}
                                      aria-label="拍攝與 Vlog 建議"
                                    >
                                      {photoGuide.photo && (
                                        <figure className="spg-photo">
                                          <img
                                            src={photoGuide.photo}
                                            alt={`${slot.title} 旅拍機位實景參考`}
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
                                  )}

                                  {/* Inline Dining Card right inside this meal's exact time slot */}
                                  {slotMeals.length > 0 && (
                                    <div className="bslot-inline-stack">
                                      {slotMeals.map((m) => (
                                        <div key={m.code} className="bslot-inline-card is-meal">
                                          <div className="bmeal-row">
                                            {(m.dishPhoto || m.venuePhoto) && (
                                              <div className="bmeal-thumbs">
                                                {m.dishPhoto && (
                                                  <figure className="bmeal-thumb">
                                                    <img src={m.dishPhoto} alt={`${m.name} 招牌餐點`} loading="lazy" />
                                                    <span>餐點</span>
                                                  </figure>
                                                )}
                                                {m.venuePhoto && (
                                                  <figure className="bmeal-thumb">
                                                    <img src={m.venuePhoto} alt={`${m.name} 餐廳實景`} loading="lazy" />
                                                    <span>餐廳</span>
                                                  </figure>
                                                )}
                                              </div>
                                            )}
                                            <div className="bmeal-copy">
                                              <div className="bmeal-head">
                                                <strong>{m.name}</strong>
                                                <span>{m.when}</span>
                                              </div>
                                              <div className="bmeal-links-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                                                <a
                                                  href={googleMapSearch(m.mapQuery || `${m.name} ${m.city}`)}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="inline-ext-link"
                                                >
                                                  <MapPin size={12} weight="regular" aria-hidden="true" />
                                                  <span>Google Maps 位置</span>
                                                </a>
                                                {m.url && (
                                                  <a
                                                    href={m.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-ext-link"
                                                  >
                                                    <span>官網／訂位</span>
                                                    <ArrowSquareOut size={12} weight="regular" aria-hidden="true" />
                                                  </a>
                                                )}
                                              </div>
                                            </div>
                                          </div>

                                          {m.dishes && m.dishes.length > 0 && (
                                            <div className="bmeal-dishes-inline">
                                              <span className="bmeal-dishes-badge">必點</span>
                                              <div className="bmeal-dish-pills">
                                                {m.dishes.map((dish) => (
                                                  <span key={dish.name} className="bmeal-dish-pill" title={dish.note}>
                                                    {dish.name}
                                                  </span>
                                                ))}
                                              </div>
                                            </div>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  )}

                                  {/* Inline Hotel Card right inside check-in / hotel slot */}
                                  {isHotelSlot && renderInlineStay()}
                                </div>
                              </li>
                            );
                          })}

                          {/* If consecutive stay night has no explicit check-in slot, append minimal 1-line Tonight's Stay row */}
                          {stay && hotelSlotIdx === -1 && (
                            <li className="bslot-stay-tail">
                              <time>今晚</time>
                              <div className="bslot-content">
                                {isContinuationStay ? (
                                  renderInlineStay()
                                ) : (
                                  <>
                                    <div className="bslot-head-row">
                                      <strong>
                                        <span className="bslot-tag is-stay">住宿</span>
                                        <span>入住 {stay.name}</span>
                                      </strong>
                                    </div>
                                    {renderInlineStay()}
                                  </>
                                )}
                              </div>
                            </li>
                          )}
                        </ol>
                      );
                    })()}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Bottom Travel Essentials & Room Booking Verification */}
      <section id="brochure-notes" className="brochure-section brochure-notes-section">
        <div className="shell">
          <div className="brochure-section-head">
            <span className="brochure-en-label">TRAVEL ESSENTIALS</span>
            <h2>自由行須知與雙人房即時查房清單</h2>
          </div>

          <div className="brochure-notes-grid">
            <div className="brochure-note-card">
              <Compass size={18} weight="regular" aria-hidden="true" />
              <h3>高分精選住宿＆訂房提醒（2 人 1 房）</h3>
              <p>
                全線 6 段（19 晚）已 100% 確認訂房 ✅：房價合計 <strong>€1,620.94（約 NT$56,664）</strong>＋五城現場城市稅約 <strong>€91.5（約 NT$3,205）</strong>＝含稅全包約 <strong>NT$59,869（均 NT$3,151／晚）</strong>！
              </p>
            </div>
            <div className="brochure-note-card">
              <ForkKnife size={18} weight="regular" aria-hidden="true" />
              <h3>22 天總旅費精算（含已購機票 NT$33,153）</h3>
              <p>
                單人基本總旅費逐項精算約 <strong>NT$112,801（約 NT$11.3 萬／人，雙人約 NT$22.6 萬）</strong>：機票 $33,153 ＋ 住宿分攤 $28,333（19 晚全部已訂 ✅）＋ 20 日午晚餐＆19 日早餐（含 9 餐米其林＋5 晚泡麵）$24,980 ＋ 全線純大眾運輸＆遊船 $12,120（已套用 2027 官方最新票價＋薩爾茲堡免費交通卡＋瓦豪 Einfach-Raus 省錢票！）＋ 門票＆金色大廳音樂會 $7,730 ＋ 保險網卡洗衣雜支 $4,500 ＋ 五城現場城市稅＆匯差緩衝 $1,985（布拉格旅拍、Jellycat 與維也納 9 品牌輕奢包另計）。
              </p>
            </div>
            <div className="brochure-note-card">
              <Train size={18} weight="regular" aria-hidden="true" />
              <h3>100% 純大眾運輸＆早鳥購票時程</h3>
              <p>
                跨國長程火車（維也納→布達佩斯、布達佩斯→布拉格、薩爾茲堡→維也納）於出發前 <strong>60–90 天</strong>在 ÖBB／ČD 官網搶早鳥票最省；5/8 國定假日布拉格→CK RegioJet 巴士與 5/9 CK→Linz Wissensturm FlixBus 建議提前 <strong>3–4 週</strong>訂座。
              </p>
            </div>
            <div className="brochure-note-card">
              <AirplaneTilt size={18} weight="regular" aria-hidden="true" />
              <h3>防假日人潮＆離境退稅提醒</h3>
              <p>
                塞切尼溫泉已排 4/30 週五平日（兩人合買 1 Cabin＋1 Locker）、哈修塔特排 5/11 週二純平日（Zauner 湖魚正常營業）；5/15 維也納 T3 離境退稅採分流辦理：<strong>託運退稅品</strong>先於大廳海關蓋章再託運，<strong>手提輕奢包款（Polène / Longchamp / Furla / Sandro 等）</strong>切勿拆標，過安檢出境後於禁區內海關蓋章退稅！
              </p>
            </div>
            <div className="brochure-note-card">
              <MapPin size={18} weight="regular" aria-hidden="true" />
              <h3>德語區週日／國定假日商店公休＆車站例外補貨</h3>
              <p>
                依奧地利、德國法規，<strong>星期日與國定假日多數一般商店、百貨與超市皆不營業</strong>（反轉路線已完美閃過 5/6 奧地利升天節！5/8 捷克解放日 200㎡ 以上賣場休市）。伴手禮請提前於平日（5/7 布拉格、5/12 週三薩爾茲堡糧食街、5/13–5/14 維也納）買齊；假日緊急採買可善用我們飯店旁 4–9 分鐘的例外營業站內超市：<strong>Salzburg Hbf SPAR（06:00–23:00）</strong>、<strong>Wien Hbf INTERSPAR pronto（06:00–23:00）</strong>與機場 T3 免稅店。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Printable Packing List & Travel Notes */}
      <section id="brochure-packing" className="brochure-section brochure-packing-section">
        <div className="shell">
          <div className="brochure-section-head">
            <span className="brochure-en-label">PACKING CHECKLIST &amp; NOTES</span>
            <h2>備註・中歐 22 日攜帶物品清單（可列印對照）</h2>
          </div>

          <div className="brochure-packing-notes-strip">
            {PACKING_IMPORTANT_NOTES.map((n) => (
              <div key={n.id} className="bpn-item">
                <strong>[{n.tag}] {n.title}</strong>
                <span>{n.body}</span>
              </div>
            ))}
          </div>

          <div className="brochure-packing-grid">
            {PACKING_GROUPS.map((group) => (
              <div key={group.id} className="brochure-packing-card">
                <h3>{group.title}</h3>
                <p className="bpc-sub">{group.subtitle}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <span className="bpc-box" aria-hidden="true">☐</span>
                      <div className="bpc-copy">
                        <strong>
                          {item.name}
                          <em className="bpc-carry">{item.carry}</em>
                        </strong>
                        <small>{item.note}</small>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
