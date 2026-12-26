import { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { salzburgHighlights } from '../data/media';
import {
  ArrowLeft,
  ArrowRight,
  Crosshair,
  GlobeHemisphereWest,
  MapTrifold,
  Pause,
  Play,
  Stamp,
  Train,
} from '@phosphor-icons/react';

// 8 chronological stops along the 22-day Central Europe loop with real GPS & photography
const STOPS = [
  {
    num: '01',
    code: 'AT',
    name: '維也納',
    en: 'Vienna',
    lat: 48.2085,
    lng: 16.3731,
    dates: '4/26–4/28 · 3 晚',
    dayIndex: 1,
    leg: "RJX 1269 09:40–12:29 → Keleti",
    highlight: '聖史蒂芬大教堂・美泉宮短版・金色大廳音樂會',
    photo: './images/vienna_spring.jpg',
  },
  {
    num: '02',
    code: 'HU',
    name: '布達佩斯',
    en: 'Budapest',
    lat: 47.4979,
    lng: 19.0402,
    dates: '4/29–5/2 · 4 晚',
    dayIndex: 4,
    leg: "EC 278 09:30–16:23 → 布拉格",
    highlight: '平日塞切尼溫泉・漁人堡・多瑙河黃金夜景',
    photo: './images/budapest_danube.jpg',
  },
  {
    num: '03',
    code: 'CZ',
    name: '布拉格',
    en: 'Prague',
    lat: 50.0875,
    lng: 14.4213,
    dates: '5/3–5/7 · 5 晚深遊',
    dayIndex: 8,
    leg: "IC 533 09:20–11:49 → 庫倫洛夫",
    highlight: '查理大橋晨拍・布拉格城堡・伏爾塔瓦河畔',
    photo: './images/prague_charles_bridge.jpg',
  },
  {
    num: '04',
    code: 'CZ',
    name: '庫倫洛夫',
    en: 'Český Krumlov',
    lat: 48.8111,
    lng: 14.3159,
    dates: '5/8 · 童話夜宿 1 晚',
    dayIndex: 13,
    leg: "FlixBus 11:45 → Linz → WB732 15:26",
    highlight: '伏爾塔瓦河 S 彎・彩繪塔・無團客藍調夜景',
    photo: './images/krumlov.webp',
  },
  {
    num: '05',
    code: 'AT',
    name: '薩爾茲堡',
    en: 'Salzburg',
    lat: 47.8,
    lng: 13.0458,
    dates: '5/9–5/12 · 4 晚基地',
    dayIndex: 14,
    photo: './images/salzburg.webp',
  },
  {
    num: '06',
    code: 'DE',
    name: '國王湖',
    en: 'Königssee',
    lat: 47.5892,
    lng: 12.989,
    dates: '5/10 · 跨境一日遊',
    dayIndex: 15,
    leg: "09:00 首船已公布，備船與回程時間待確認。13:26 往鹽礦，早班 12:56、備班 13:56。",
    highlight: '紅蔥頭教堂・回音壁・德奧阿爾卑斯峽灣',
    photo: './images/koenigssee.jpg',
  },
  {
    num: '07',
    code: 'AT',
    name: '哈修塔特',
    en: 'Hallstatt',
    lat: 47.5622,
    lng: 13.6494,
    dayIndex: 16,
    leg: "17:03 Lahn 544 → 17:50 Bad Ischl 外帶晚餐，150 主班 18:24，備 18:54／19:24；5/13 RJX 13161 14:07 → 維也納",
    highlight: '渡船進村・明信片觀景點・湖畔野餐',
    photo: './images/hallstatt.webp',
  },
  {
    num: '08',
    code: 'AT',
    name: '瓦豪河谷',
    en: 'Wachau Valley',
    lat: 48.3958,
    lng: 15.5204,
    dates: '5/14 · 經典多瑙河遊船',
    dayIndex: 19,
    leg: "西站直達 Melk → DDSG → REX4",
    highlight: '梅爾克金色修道院・河谷葡萄梯田・船上看藍塔',
    photo: './images/wachau.jpg',
  },
];

const STAMPS = [
  {
    code: 'AT',
    country: '奧地利 Austria',
    cities: '維也納 · 薩爾茲堡 · 哈修塔特 · 瓦豪河谷',
    nights: '9 晚',
    coords: '48.2082° N, 16.3738° E',
    stopIdx: 0,
    dayIndex: 1,
  },
  {
    code: 'HU',
    country: '匈牙利 Hungary',
    cities: '布達佩斯 · 塞切尼溫泉 · 多瑙河夜景',
    nights: '4 晚',
    coords: '47.4979° N, 19.0402° E',
    stopIdx: 1,
    dayIndex: 4,
  },
  {
    code: 'DE',
    country: '德國 Germany',
    cities: '巴伐利亞國王湖 · 貝希特斯加登百年鹽礦',
    nights: '跨境一日',
    coords: '47.5892° N, 12.9890° E',
    stopIdx: 5,
    dayIndex: 15,
  },
  {
    code: 'CZ',
    country: '捷克 Czechia',
    cities: '布拉格百塔 · 查理大橋 · 庫倫洛夫',
    nights: '6 晚',
    coords: '50.0875° N, 14.4213° E',
    stopIdx: 2,
    dayIndex: 8,
  },
];

const TILE_PROVIDERS = {
  road: [
    {
      url: 'https://mt{s}.google.com/vt/lyrs=m&hl=zh-TW&scale=2&x={x}&y={y}&z={z}',
      subdomains: '0123',
      maxZoom: 18,
    },
    {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      subdomains: 'abc',
      maxZoom: 18,
    },
    {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      subdomains: '',
      maxZoom: 18,
    },
  ],
  satellite: [
    {
      url: 'https://mt{s}.google.com/vt/lyrs=y&hl=zh-TW&scale=2&x={x}&y={y}&z={z}',
      subdomains: '0123',
      maxZoom: 18,
    },
    {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      subdomains: '',
      maxZoom: 18,
    },
  ],
};

/**
 * Home Interactive Showcase:
 * Left: Interactive Holographic Metallic-Foil Rail Pass with 4 country stamps
 * Right: Interactive Google Maps Central Europe 8-Stop Loop (Leaflet + Google zh-TW tiles,
 *        zero flicker, zero hover jump, chronological auto-cruise, and real-photo HUD)
 */
export function InteractivePassportStage({ onJumpToDay, onStartAtlasTour, reducedMotion, tripState }) {
  const [activeStopIdx, setActiveStopIdx] = useState(0);
  const [autoCruise, setAutoCruise] = useState(() => !reducedMotion && !window.matchMedia('(max-width: 960px)').matches);
  const [stampedCode, setStampedCode] = useState(null);
  const [mapLayer, setMapLayer] = useState('road'); // 'road' | 'satellite'

  const passRef = useRef(null);
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const routeLayerRef = useRef(null);
  const markerLayerRef = useRef(null);
  const fallbackIdxRef = useRef(0);
  const tileErrorsRef = useRef(0);

  const stop = STOPS[activeStopIdx];
  let activeStop = stop;
  if (stop.dayIndex === 14) {
    const { leg, highlight } = salzburgHighlights(tripState);
    activeStop = { ...stop, leg, highlight };
  } else if (tripState.alternate && stop.dayIndex === 15) {
    activeStop = { ...stop, dates: '5/10 已改薩爾茲堡雨備', leg: '國王湖跨境路線僅供參考' };
  } else if (stop.dayIndex === 16) {
    activeStop = { ...stop, dayIndex: tripState.swapped ? 17 : 16, dates: (tripState.swapped ? '5/12' : '5/11') + ' · 湖區一日遊' };
  }
  const activeStamp = STAMPS.find((s) => s.code === activeStop.code) || STAMPS[0];

  useEffect(() => {
    if (!autoCruise || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveStopIdx((prev) => (prev + 1) % STOPS.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [autoCruise, reducedMotion]);

  const handleSelectStop = useCallback((idx, pauseCruise = true) => {
    setActiveStopIdx(idx);
    if (pauseCruise) setAutoCruise(false);
  }, []);

  const handleSelectStamp = (stamp) => {
    setActiveStopIdx(stamp.stopIdx);
    setAutoCruise(false);
    setStampedCode(stamp.code);
    window.setTimeout(() => setStampedCode(null), 460);
  };

  const handlePassMove = (e) => {
    if (reducedMotion || !passRef.current) return;
    const rect = passRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 13;
    const ry = (px - 0.5) * 15;
    passRef.current.style.setProperty('--hx', `${Math.round(px * 100)}%`);
    passRef.current.style.setProperty('--hy', `${Math.round(py * 100)}%`);
    passRef.current.style.setProperty('--foil-angle', `${Math.round(px * 260 + 40)}deg`);
    passRef.current.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handlePassLeave = () => {
    if (!passRef.current) return;
    passRef.current.style.transform = '';
  };

  const fitAllStops = useCallback((animate = false) => {
    const map = mapRef.current;
    if (!map) return;
    const bounds = L.latLngBounds(STOPS.map((st) => [st.lat, st.lng]));
    map.fitBounds(bounds, {
      paddingTopLeft: [40, 32],
      paddingBottomRight: [40, 128],
      maxZoom: 8,
      animate,
      duration: 0.45,
    });
  }, []);

  const applyTileLayer = useCallback((styleKey, providerIdx = 0) => {
    const map = mapRef.current;
    if (!map) return;
    const list = TILE_PROVIDERS[styleKey] || TILE_PROVIDERS.road;
    const cfg = list[Math.min(providerIdx, list.length - 1)];

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    fallbackIdxRef.current = providerIdx;
    tileErrorsRef.current = 0;

    const layer = L.tileLayer(cfg.url, {
      subdomains: cfg.subdomains,
      maxZoom: cfg.maxZoom,
      keepBuffer: 4,
      updateWhenIdle: false,
    });

    layer.on('tileerror', () => {
      tileErrorsRef.current += 1;
      if (tileErrorsRef.current >= 4 && fallbackIdxRef.current < list.length - 1) {
        applyTileLayer(styleKey, fallbackIdxRef.current + 1);
      }
    });

    layer.addTo(map);
    tileLayerRef.current = layer;
  }, []);

  // Mount persistent Leaflet Google Map once
  useEffect(() => {
    const el = mapElRef.current;
    if (!el || mapRef.current) return undefined;

    const map = L.map(el, {
      center: [48.45, 15.6],
      zoom: 6,
      zoomControl: false,
      attributionControl: false,
      fadeAnimation: false,
      preferCanvas: true,
      scrollWheelZoom: false,
      dragging: !window.matchMedia('(pointer: coarse)').matches,
    });

    routeLayerRef.current = L.layerGroup().addTo(map);
    markerLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    applyTileLayer('road', 0);
    fitAllStops(false);

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      routeLayerRef.current = null;
      markerLayerRef.current = null;
    };
  }, [applyTileLayer, fitAllStops]);

  // Switch street <-> satellite tiles cleanly without resetting view
  useEffect(() => {
    applyTileLayer(mapLayer, 0);
  }, [mapLayer, applyTileLayer]);

  // Render 8-stop Central Europe loop & crisp numbered city pins
  useEffect(() => {
    const routeLayer = routeLayerRef.current;
    const markerLayer = markerLayerRef.current;
    if (!routeLayer || !markerLayer) return;

    routeLayer.clearLayers();
    markerLayer.clearLayers();

    for (let i = 0; i < STOPS.length; i += 1) {
      const a = STOPS[i];
      const b = STOPS[(i + 1) % STOPS.length];
      const isCurLeg = i === activeStopIdx;

      L.polyline(
        [
          [a.lat, a.lng],
          [b.lat, b.lng],
        ],
        {
          color: '#ffffff',
          weight: isCurLeg ? 7.5 : 5,
          opacity: isCurLeg ? 0.95 : 0.72,
          interactive: false,
        }
      ).addTo(routeLayer);

      L.polyline(
        [
          [a.lat, a.lng],
          [b.lat, b.lng],
        ],
        {
          color: isCurLeg ? '#d96b27' : '#102e28',
          weight: isCurLeg ? 4 : 2.5,
          opacity: isCurLeg ? 1 : 0.75,
          dashArray: i === 2 || i === 3 || i === 4 ? '6 6' : undefined,
          interactive: false,
        }
      ).addTo(routeLayer);
    }

    STOPS.forEach((st, i) => {
      const isCur = i === activeStopIdx;
      const icon = L.divIcon({
        className: 'lf-pin-wrapper',
        html: `
          <div class="home-gmap-pin ${isCur ? 'is-active' : ''}">
            <em>${st.num}</em>
            <span>${st.name}</span>
          </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([st.lat, st.lng], {
        icon,
        zIndexOffset: isCur ? 900 : 100 + i,
      });

      marker.on('click', () => handleSelectStop(i, true));
      marker.addTo(markerLayer);
    });
  }, [activeStopIdx, handleSelectStop]);

  return (
    <section className="passport-stage-section" aria-labelledby="passport-stage-title">
      <div className="shell">
        <div className="passport-stage-grid">
          {/* LEFT: Interactive Holographic Metallic-Foil Rail Pass */}
          <div className="passport-col">
            <span className="sp-en-kicker">INTERACTIVE DIGITAL RAIL PASS · 2027</span>
            <h2 id="passport-stage-title" className="passport-stage-title">
              中歐互動護照與 Google 路線圖
            </h2>
            <p className="passport-stage-sub">
              {tripState.alternate ? '已選薩爾茲堡雨備，德國郵戳和國王湖只供主線參考。' : '點選四國郵戳或地圖上的城市，查看 8 大站點與城際交通。'}
            </p>

            <div
              ref={passRef}
              className="passport-holo-card"
              onMouseMove={handlePassMove}
              onMouseLeave={handlePassLeave}
            >
              <div className="passport-foil-overlay" aria-hidden="true" />
              <div className="passport-holo-top">
                <div>
                  <span className="pass-micro">ALPINE EXPRESS · 2 ADULTS</span>
                  <strong>TPE ✈ VIE · CENTRAL EUROPE</strong>
                </div>
                <span className="pass-badge">22 DAYS</span>
              </div>

              <div className="passport-route-telemetry">
                <div>
                  <small>目前焦點國別</small>
                  <strong>{activeStamp.country}</strong>
                </div>
                <div>
                  <small>停留節奏</small>
                  <strong>{activeStamp.nights}</strong>
                </div>
              </div>

              <p className="passport-cities-line">{activeStamp.cities}</p>
              <code className="passport-coords-line">{activeStamp.coords}</code>

              <div className="passport-stamps-row" role="tablist" aria-label="切換四國焦點">
                {STAMPS.map((st) => (
                  <button
                    key={st.code}
                    type="button"
                    role="tab"
                    aria-selected={st.code === activeStamp.code}
                    className={`passport-stamp-btn ${st.code === activeStamp.code ? 'is-active' : ''} ${stampedCode === st.code ? 'is-stamping' : ''}`}
                    onClick={() => handleSelectStamp(st)}
                  >
                    <Stamp size={14} weight="bold" aria-hidden="true" />
                    <span>{st.code}</span>
                  </button>
                ))}
              </div>

              <div className="passport-holo-foot">
                <span className="pass-barcode" aria-hidden="true">
                  ||| || |||| | ||| || |||| || | |||
                </span>
                <button
                  type="button"
                  className="pass-jump-btn"
                  onClick={() => onJumpToDay(activeStop.dayIndex)}
                >
                  <span>前往{tripState.alternate && stop.dayIndex === 15 ? '薩爾茲堡雨備' : activeStop.name}行程</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Google Maps Central Europe 8-Stop Loop */}
          <div className="terrain-preview-card">
            <div className="terrain-preview-head">
              <div>
                <span className="terrain-live-dot" aria-hidden="true" />
                <strong>奧匈德捷 Google 路線地圖 · 8 站 1,420 km</strong>
              </div>
              <div className="terrain-head-controls">
                <button
                  type="button"
                  className={`terrain-mini-btn ${autoCruise ? 'is-on' : ''}`}
                  onClick={() => setAutoCruise((v) => !v)}
                  aria-label={autoCruise ? '暫停自動輪播' : '開啟自動輪播'}
                >
                  {autoCruise ? <Pause size={12} weight="fill" /> : <Play size={12} weight="fill" />}
                  <span>{autoCruise ? '巡航中' : '自動輪播'}</span>
                </button>
                <button
                  type="button"
                  className={`terrain-mini-btn ${mapLayer === 'satellite' ? 'is-on' : ''}`}
                  onClick={() => setMapLayer((m) => (m === 'road' ? 'satellite' : 'road'))}
                >
                  <GlobeHemisphereWest size={12} weight="bold" aria-hidden="true" />
                  <span>{mapLayer === 'satellite' ? '街道' : '衛星'}</span>
                </button>
                <button
                  type="button"
                  className="terrain-mini-btn"
                  onClick={() => fitAllStops(true)}
                  title="重設全覽視野"
                >
                  <Crosshair size={12} weight="bold" aria-hidden="true" />
                  <span>全覽</span>
                </button>
              </div>
            </div>

            <div className="terrain-stage-wrap">
              <div
                ref={mapElRef}
                className="home-gmap-canvas"
                aria-label="奧匈德捷 8 站 Google 互動路線地圖"
              />

              {/* Live Focused Stop Real-Photo Telemetry HUD */}
              <div className="terrain-stop-hud">
                <img
                  src={activeStop.photo}
                  alt={`${activeStop.name} 旅遊實景`}
                  className="tsh-photo"
                  width="96"
                  height="72"
                />
                <div className="tsh-body">
                  <div className="tsh-top">
                    <span className="tsh-num">STOP {activeStop.num} / 08</span>
                    <span className="tsh-dates">{activeStop.dates}</span>
                  </div>
                  <h4>
                    {activeStop.name} <small>{activeStop.en}</small>
                  </h4>
                  <p className="tsh-hi" style={stop.dayIndex === 14 ? { whiteSpace: 'normal' } : undefined}>{activeStop.highlight}</p>
                  <div className="tsh-leg">
                    <Train size={13} weight="fill" aria-hidden="true" />
                    <span>{activeStop.leg}</span>
                  </div>
                </div>
                <div className="tsh-actions">
                  <div className="tsh-step-pair">
                    <button
                      type="button"
                      className="tsh-step-btn"
                      aria-label="上一站"
                      onClick={() => handleSelectStop((activeStopIdx - 1 + STOPS.length) % STOPS.length)}
                    >
                      <ArrowLeft size={14} weight="bold" />
                    </button>
                    <button
                      type="button"
                      className="tsh-step-btn"
                      aria-label="下一站"
                      onClick={() => handleSelectStop((activeStopIdx + 1) % STOPS.length)}
                    >
                      <ArrowRight size={14} weight="bold" />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="tsh-go-btn"
                    onClick={() => onJumpToDay(activeStop.dayIndex)}
                  >
                    <span>看行程</span>
                    <ArrowRight size={12} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="terrain-preview-foot">
              <span>Google 中文底圖 × 8 大城市 GPS 精準座標，點選任一城市查看交通銜接</span>
              <button type="button" className="terrain-launch-btn" onClick={onStartAtlasTour}>
                <MapTrifold size={15} weight="bold" aria-hidden="true" />
                <span>開啟完整 Google 地圖</span>
                <ArrowRight size={12} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
