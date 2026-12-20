import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowCounterClockwise,
  ArrowRight,
  Cube,
  MapPinLine,
  Play,
  Stop,
} from '@phosphor-icons/react';
import { DAYS } from '../data/tripData';
import { LANDMARKS, PHOTOS, PLACES, ROUTE_PATHS } from '../data/media';
import { RouteMap3D } from './RouteMap3D';
import { GoogleMapExplorer } from './GoogleMapExplorer';

gsap.registerPlugin(useGSAP);

export function AtlasShowcase({
  dayIndex,
  selectedCity,
  onSelectCity,
  activeDay,
  activeBodyIndex,
  isAltSalzburg,
  isKarlovyVary,
  mapMode,
  onMapModeChange,
  focusedPlaceId,
  getCurrentDay,
  onSelectDay,
  getLandmarkDay,
  getLandmarkNote,
  onJumpToDay,
  onAnnounce,
  itineraryLegs,
  reducedMotion,
  tourTrigger,
}) {
  const [resetSignal, setResetSignal] = useState(0);
  const [cityPickSignal, setCityPickSignal] = useState(0);
  const [tourState, setTourState] = useState({
    playing: false,
    step: 0,
    segment: null,
    back: false,
    progress: 0,
    label: '全程覽圖 · 拖曳探索立體地形或點選城市地標',
  });

  const tourRef = useRef({
    playing: false,
    step: 0,
    elapsed: 0,
    last: 0,
    arrived: false,
    raf: 0,
  });
  const cardRef = useRef(null);
  const legsRef = useRef(itineraryLegs);
  legsRef.current = itineraryLegs;

  const stopTour = useCallback((customLabel) => {
    window.cancelAnimationFrame(tourRef.current.raf);
    tourRef.current = {
      playing: false,
      step: 0,
      elapsed: 0,
      last: 0,
      arrived: false,
      raf: 0,
    };
    setTourState({
      playing: false,
      step: 0,
      segment: null,
      back: false,
      progress: 0,
      label: customLabel || '全程覽圖 · 拖曳探索立體地形或點選城市地標',
    });
  }, []);

  const startTour = useCallback(() => {
    onMapModeChange('3d');
    stopTour();
    const legs = legsRef.current;
    if (!legs.length) return;

    onSelectCity('維也納');
    setResetSignal((n) => n + 1);

    tourRef.current.playing = true;
    const duration = reducedMotion ? 200 : 1350;
    const holdTime = reducedMotion ? 900 : 1450;

    const tick = (now) => {
      const t = tourRef.current;
      if (!t.playing) return;
      const leg = legs[t.step];
      const route = ROUTE_PATHS[leg.segment];
      t.elapsed += t.last ? Math.min(now - t.last, 100) : 0;
      t.last = now;

      const progress = Math.min(1, t.elapsed / duration);
      const direction = leg.back ? [...route.cities].reverse() : route.cities;
      const dayLabel = DAYS[leg.dayIndex]?.day || '';

      setTourState({
        playing: true,
        step: t.step,
        segment: leg.segment,
        back: leg.back,
        progress,
        label: `${t.step + 1} / ${legs.length} · ${dayLabel} ${direction.join(' → ')}`,
      });

      if (t.elapsed >= duration && !t.arrived) {
        t.arrived = true;
        const destCity = route.cities[leg.back ? 0 : 1];
        onSelectCity(destCity);
      }

      if (t.elapsed >= duration + holdTime) {
        t.step += 1;
        if (t.step >= legs.length) {
          stopTour('全程導覽完畢 · 回到維也納');
          return;
        }
        t.elapsed = 0;
        t.arrived = false;
      }

      t.raf = window.requestAnimationFrame(tick);
    };

    tourRef.current.raf = window.requestAnimationFrame(tick);
  }, [stopTour, onSelectCity, onMapModeChange, reducedMotion]);

  useEffect(() => {
    if (tourTrigger > 0) {
      startTour();
    }
  }, [tourTrigger, startTour]);

  useEffect(() => () => window.cancelAnimationFrame(tourRef.current.raf), []);

  const handleWebGLFallback = useCallback(() => {
    onMapModeChange('google');
  }, [onMapModeChange]);

  const handleManualCity = useCallback(
    (city) => {
      if (tourRef.current.playing) stopTour();
      onSelectCity(city);
      setCityPickSignal((n) => n + 1);
    },
    [stopTour, onSelectCity]
  );

  useGSAP(
    () => {
      if (reducedMotion || !cardRef.current || mapMode !== '3d') return;
      gsap.fromTo(
        cardRef.current,
        { opacity: 0.4, y: 10 },
        { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out' }
      );
    },
    { dependencies: [selectedCity, mapMode, reducedMotion] }
  );

  const info = LANDMARKS[selectedCity] || LANDMARKS['維也納'];
  const photo = PHOTOS[info.photoIndex];
  const dayPos = getLandmarkDay(selectedCity);
  const dateObj = DAYS[dayPos];

  return (
    <section id="atlas" className="atlas-section page-view-padded" aria-labelledby="atlas-title">
      <div className="shell atlas-header">
        <div>
          <p className="eyebrow atlas-eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            INTERACTIVE 3D &amp; GOOGLE MAPS ATLAS
          </p>
          <h1 id="atlas-title" className="atlas-heading">
            中歐四國導覽地圖與座標規劃
          </h1>
        </div>

        <div className="atlas-toolbar">
          {mapMode === '3d' && (
            <>
              <button
                type="button"
                className={`atlas-action-btn ${tourState.playing ? 'is-active' : ''}`}
                onClick={tourState.playing ? () => stopTour() : startTour}
              >
                {tourState.playing ? (
                  <>
                    <Stop size={16} weight="fill" aria-hidden="true" />
                    <span>停止導覽</span>
                  </>
                ) : (
                  <>
                    <Play size={16} weight="fill" aria-hidden="true" />
                    <span>播放全程導覽</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="atlas-tool-btn"
                onClick={() => setResetSignal((n) => n + 1)}
              >
                <ArrowCounterClockwise size={16} weight="regular" aria-hidden="true" />
                <span>重設視角</span>
              </button>
            </>
          )}

          <div className="mode-switch" role="group" aria-label="地圖檢視模式">
            <button
              type="button"
              className={`mode-btn ${mapMode === '3d' ? 'is-selected' : ''}`}
              onClick={() => onMapModeChange('3d')}
              aria-pressed={mapMode === '3d'}
            >
              <Cube size={15} weight="regular" aria-hidden="true" />
              <span>3D 實景航線</span>
            </button>
            <button
              type="button"
              className={`mode-btn ${mapMode === 'google' ? 'is-selected' : ''}`}
              onClick={() => {
                if (tourRef.current.playing) stopTour();
                onMapModeChange('google');
              }}
              aria-pressed={mapMode === 'google'}
            >
              <MapPinLine size={15} weight="regular" aria-hidden="true" />
              <span>Google 地圖</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Stage */}
      <div className="shell">
        <div className="atlas-stage-frame">
          <div className="atlas-status-bar">
            <span
              className={`status-indicator ${tourState.playing ? 'is-live' : ''}`}
              aria-hidden="true"
            />
            <span className="status-text">
              {mapMode === '3d'
                ? tourState.label
                : `Google Maps 實景座標模式 · 涵蓋景點、飯店、車站碼頭與精選餐館`}
            </span>
            {mapMode === '3d' ? (
              <div className="atlas-legend" aria-label="路線圖例">
                <span className="legend-item">
                  <i className="legend-solid" aria-hidden="true" /> 城際移動
                </span>
                <span className="legend-item">
                  <i className="legend-branch" aria-hidden="true" /> 當日往返
                </span>
              </div>
            ) : (
              <div className="atlas-legend" aria-label="座標分類圖例">
                <span className="legend-item">
                  <i className="gmap-cat-dot is-attraction" aria-hidden="true" /> 景點
                </span>
                <span className="legend-item">
                  <i className="gmap-cat-dot is-hotel" aria-hidden="true" /> 飯店
                </span>
                <span className="legend-item">
                  <i className="gmap-cat-dot is-transport" aria-hidden="true" /> 交通
                </span>
                <span className="legend-item">
                  <i className="gmap-cat-dot is-meal" aria-hidden="true" /> 餐廳
                </span>
              </div>
            )}
          </div>

          <div className="atlas-viewport">
            {mapMode === '3d' ? (
              <>
                <RouteMap3D
                  selectedCity={selectedCity}
                  onSelectCity={handleManualCity}
                  tourState={tourState}
                  resetSignal={resetSignal}
                  reducedMotion={reducedMotion}
                  onWebGLFallback={handleWebGLFallback}
                />

                {/* Floating Editorial Landmark Card */}
                <article ref={cardRef} className="atlas-landmark-card">
                  <div className="landmark-thumb">
                    <img src={photo.src} alt={photo.title} width="320" height="210" loading="lazy" />
                    <span className="landmark-coords">{info.coords}</span>
                  </div>
                  <div className="landmark-body">
                    <div className="landmark-meta">
                      <span>
                        {selectedCity} · {info.country}
                      </span>
                      <span className="landmark-date-tag">{dateObj.day}</span>
                    </div>
                    <h3>{photo.title}</h3>
                    <p>{getLandmarkNote(selectedCity)}</p>
                    <div className="landmark-btn-row">
                      <button
                        type="button"
                        className="landmark-jump-btn"
                        onClick={() => onJumpToDay(dayPos)}
                      >
                        <span>查看 {dateObj.day} 行程</span>
                        <ArrowRight size={14} weight="regular" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="landmark-gmap-btn"
                        onClick={() => {
                          if (tourRef.current.playing) stopTour();
                          onMapModeChange('google');
                        }}
                      >
                        <MapPinLine size={14} weight="regular" aria-hidden="true" />
                        <span>Google 座標</span>
                      </button>
                    </div>
                  </div>
                </article>
              </>
            ) : (
              <GoogleMapExplorer
                dayIndex={dayIndex}
                selectedCity={selectedCity}
                activeDay={activeDay}
                activeBodyIndex={activeBodyIndex}
                isAltSalzburg={isAltSalzburg}
                isKarlovyVary={isKarlovyVary}
                focusedPlaceId={focusedPlaceId}
                cityPickSignal={cityPickSignal}
                getCurrentDay={getCurrentDay}
                onSelectDay={onSelectDay}
                onSelectCity={handleManualCity}
                onAnnounce={onAnnounce}
              />
            )}
          </div>

          {/* City Selector Rail (controls both 3D camera fly-to & Google Maps city filter) */}
          <div className="atlas-city-rail" role="group" aria-label="選擇路線城市">
            {PLACES.map((place) => {
              const active = selectedCity === place.name;
              return (
                <button
                  key={place.name}
                  type="button"
                  className={`atlas-city-pill ${active ? 'is-active' : ''} ${
                    place.type === 'daytrip' ? 'is-daytrip' : ''
                  }`}
                  onClick={() => handleManualCity(place.name)}
                  aria-pressed={active}
                >
                  <span>{place.name}</span>
                  <small>{place.type === 'daytrip' ? '往返' : '住宿'}</small>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
