import { useMapRoutes, ShoppingMapOption } from './ShoppingMap';
import { DiningPlan } from './DiningPlan';
import { GuideLabels } from './GuideLabels';
import { budgetForRoute } from '../data/budget';
import { TimeMargins } from './TimeMargins';
import { TicketLinks } from './TicketLinks';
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
  MEALS,
  MEAL_CITIES,
  STAYS,
} from '../data/tripData';
import {
  ALTERNATE_SALZBURG_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
  STAY_TO_PLACE_ID,
  buildFirstLegUrl,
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
  const priority = schedule.findIndex((s) => /回飯店入住|入住|寄行李|抵達\s*B&B|寄放行李|放行李/.test(s.title));
  if (priority >= 0) return priority;
  return -1;
}

const TRANSIT_PASS_CARDS = [
  { city: '奧地利城際＆機場', pass: 'ÖBB App（Railjet 早鳥＋西站 CJX5 直達 Melk與 DDSG 順流遊船）' },
  { city: '維也納市區', pass: 'WienMobil 比較 7 日票與短期票，機場段另計' },
  { city: '布達佩斯市區', pass: 'BudapestGO 72 小時票，5/2 原票到期後再搭車前補 24 小時票。旅行日班次待確認' },
  { city: '薩爾茲堡', pass: '住宿票含 150 至 Bad Ischl 及 546 至聖沃夫岡，840 德國段與船票另付' },
  { city: '布拉格→CK→薩爾茲堡', pass: '5/8 IC533 09:20，5/9 10:05 帶箱往 AN，FlixBus 11:45 到 Linz Wissensturm 轉 WB732 15:26' },
  { city: '布拉格市區', pass: 'PID 72h，5/6 接續 24h，5/7 晚補 90 分，5/8 補 30 分及大件行李票。五月市區逐班待確認' },
];

export function FullTourBrochure({
  tripState,
  getCurrentDay,
  onJumpToDay,
  onOpenPlaceInGoogleMap,
}) {
  const { total: routeTotal } = budgetForRoute(tripState.lakeCruise);
  const mapRoutes = useMapRoutes();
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
      // Account for both sticky bars even while the header animates out.
      const railH = document.getElementById('brochure-daily')?.offsetHeight || 0;
      const headerH = document.querySelector('.site-header')?.offsetHeight || 0;
      const anchorY = Math.max(railH + headerH + 24, 180);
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
    const mobile = window.matchMedia('(max-width: 960px)').matches;
    const goingUp = el.getBoundingClientRect().top < 0;
    const headerH = mobile && goingUp ? document.querySelector('.site-header')?.offsetHeight || 0 : 0;
    const top = window.scrollY + el.getBoundingClientRect().top - railH - headerH - 14;
    window.scrollTo({ top: Math.max(0, top), behavior: mobile ? 'instant' : 'smooth' });
  };

  return (
    <div className="brochure-page page-view-padded">
      {/* 1. Editorial Hero Header (SP Collection inspired) */}
      <section className="brochure-hero">
        <div className="shell brochure-hero-grid">
          <div className="brochure-hero-copy">
            <div className="brochure-hero-badges">
              <span className="brochure-days-pill">22 DAYS</span>
              <span className="brochure-meta-tag">{tripState.alternate ? '薩爾茲堡雨備・奧匈捷三國' : '大眾運輸・奧匈德捷四國'}</span>
              <span className="brochure-meta-tag">雙人自由行完整手冊</span>
            </div>

            <h1>中歐{tripState.alternate ? '三' : '四'}國經典慢旅 22 日</h1>
            <p className="brochure-subtitle">
              維也納宮殿・布達佩斯平日溫泉＆多瑙河夜景・布拉格城堡與查理大橋・庫倫洛夫童話小鎮・{tripState.alternate ? '薩爾茲堡自然博物館與莫札特出生地' : '德國國王湖與百年鹽礦'}・哈修塔特・十二角峰・{tripState.lakeCruise ? '聖沃夫岡湖遊船' : '聖吉爾根湖畔'}・瓦豪河谷遊船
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
                <span>主線基本旅費估計，含機票</span>
                <strong>每人 NT${routeTotal.toLocaleString()} · 雙人 NT${(routeTotal * 2).toLocaleString()}</strong>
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
              <span>奧地利・匈牙利・捷克{!tripState.alternate && '・德國'}</span>
              <strong>逐段交通・餐飲與備案・官方票務</strong>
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
                <small>已報到且交通穩定 19:45 到，否則 19:15</small>
              </div>
              <div className="flight-clock">
                <strong>2027/04/25（日）</strong>
                <span>BR65 23:35 待確認</span>
              </div>
              <div className="flight-arrow-cell">
                <AirplaneTilt size={16} weight="fill" aria-hidden="true" />
                <span>隔日抵達</span>
              </div>
              <div className="flight-port">
                <strong>維也納 VIE（航廈依機票）</strong>
                <small>10:02 RJ752 至 Wien Hbf，早到可搭前班</small>
              </div>
              <div className="flight-clock">
                <strong>2027/04/26（一）</strong>
                <span>預計 07:05 抵達</span>
              </div>
            </div>

            <div className="flight-row">
              <span className="flight-leg-badge is-return">回程</span>
              <div className="flight-port">
                <strong>維也納 VIE（航廈依機票）</strong>
                <small>07:30 離店，預計 09:00 到 T3，09:30 人工託運</small>
              </div>
              <div className="flight-clock">
                <strong>2027/05/15（六）</strong>
                <span>BR66 12:30 待確認</span>
              </div>
              <div className="flight-arrow-cell">
                <AirplaneTilt size={16} weight="fill" aria-hidden="true" />
                <span>隔日抵達</span>
              </div>
              <div className="flight-port">
                <strong>台北桃園 TPE（T2）</strong>
                <small>領箱後步行至 A13，預估 08:00 到站，依目的地選班</small>
              </div>
              <div className="flight-clock">
                <strong>2027/05/16（日）</strong>
                <span>預計 06:30 抵達</span>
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
          <select className="mobile-full-date" aria-label="全覽跳至日期" value={visibleDay}
            onChange={e => {
              const i = Number(e.target.value);
              scrollToSection(`brochure-day-${i + 1}`, i);
            }}>
            {DAYS.map((_, i) => {
              const d = getCurrentDay(i);
              return <option key={i} value={i}>第 {i+1} 天 · {d.day} 週{d.weekday} · {d.city}</option>;
            })}
          </select>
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
            const bodyIndex = d.bodyIndex;
            const isAltSalzburg = tripState.alternate && bodyIndex === 15;
            const isKarlovyVary = Boolean(tripState.karlovyVary) && bodyIndex === 12;

            const schedule = d.schedule;
            const placeIds = isAltSalzburg
              ? ALTERNATE_SALZBURG_PLACE_IDS
              : isKarlovyVary
                ? KARLOVY_VARY_PLACE_IDS
                : mapRoutes[d.plan] || ['wien-hbf'];
            const places = placeIds.map((id) => GEO_PLACES[id]).filter(Boolean);
            const fullDayMapUrl = buildFirstLegUrl(places);

            const stay = d.stay ? STAYS[d.stay] : null;

            const [time, routeTitle, routeNote, status] = d.summary;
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
                        {time} · {routeTitle} · {status}
                      </span>
                    </div>
                    <h3>
                      {d.title}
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
                        <span>Google 首段</span>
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

                <TimeMargins day={d} />
                <ShoppingMapOption plan={d.plan} />
                <TicketLinks day={d} />
                {d.blocks.map((block, i) => (
                  <p key={i} className="brochure-backup">{block.text}</p>
                ))}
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
                                    <span>住宿資訊</span>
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
                                      <span>{slot.title}</span> <GuideLabels codes={slot.meals} />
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
                                  <DiningPlan code={slot.meals[0]} />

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
                                                    <span>店家資訊</span>
                                                    <ArrowSquareOut size={12} weight="regular" aria-hidden="true" />
                                                  </a>
                                                )}
                                              </div>
                                            </div>
                                          </div>

                                          {m.dishes && m.dishes.length > 0 && (
                                            <div className="bmeal-dishes-inline">
                                              <span className="bmeal-dishes-badge">推薦</span>
                                              <div className="bmeal-dish-pills">
                                                {m.dishes.map((dish) => (
                                                  <span key={dish.name} className="bmeal-dish-pill" title={dish.note}>
                                                    {dish.name}{dish.priced && <> · {dish.note}</>}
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
                {tripState.lakeCruise ? '搭船主線已含湖船票' : '直返備案已扣除湖船票'}，初估每人 NT${routeTotal.toLocaleString()}。票價、替代行程及餐食另依實際購買調整，購物另計。
              </p>
            </div>
            <div className="brochure-note-card">
              <Train size={18} weight="regular" aria-hidden="true" />
              <h3>大眾運輸與購票時程</h3>
              <p>
                先確認日期與上下車站，再買限班票。跨國列車依各營運商開賣日查詢，分票轉乘需多留時間。
              </p>
            </div>
            <div className="brochure-note-card">
              <AirplaneTilt size={18} weight="regular" aria-hidden="true" />
              <h3>防假日人潮＆離境退稅提醒</h3>
              <p>
                5/15 07:10 退房，07:30 離店，08:23 REX7 直達，備 08:42／08:53。預計 09:00 到 T3，09:05 後或需排隊就略過退稅，09:20 停止辦理，09:30 人工託運。託運品先驗證再交運，略過手提品退稅。
              </p>
            </div>
            <div className="brochure-note-card">
              <MapPin size={18} weight="regular" aria-hidden="true" />
              <h3>德語區週日／國定假日商店公休＆車站例外補貨</h3>
              <p>
                假日先查營業。5/8 捷克大型商店有營業限制，{tripState.karlovyVary ? '5/6 前往 Palladium 提前備餐' : '5/7 前往 Palladium 備餐'}。週日優先查車站超市。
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
