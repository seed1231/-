import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Cube,
  Pause,
  Play,
  Stamp,
  Train,
} from '@phosphor-icons/react';
import { alpineAudio } from '../utils/alpineAudio';
import { createCentralEuropeMapTexture, geoToWorld } from '../utils/centralEuropeMapTexture';

// Exact 5:4 aspect ratio matching our Web Mercator Central Europe tile window
const STAGE_MAP_W = 15.0;
const STAGE_MAP_H = 12.0;

// 8 chronological stops along the 22-day Central Europe loop with real GPS & upgraded photography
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
    leg: 'EC 143 跨國火車 2h 49m → 布達佩斯',
    highlight: '聖史蒂芬大教堂・美泉宮花園・普拉特夜景',
    photo: './images/vienna_spring.jpg',
    labelOffset: [16, -20],
    tone: 523.25,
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
    leg: 'RJX 62 直達高鐵 5h 23m → 薩爾茲堡',
    highlight: '平日塞切尼溫泉・漁人堡・多瑙河黃金夜景',
    photo: './images/budapest_danube.jpg',
    labelOffset: [0, -24],
    tone: 587.33,
  },
  {
    num: '03',
    code: 'AT',
    name: '薩爾茲堡',
    en: 'Salzburg',
    lat: 47.8,
    lng: 13.0458,
    dates: '5/3–5/6 · 4 晚基地',
    dayIndex: 8,
    leg: '840 景觀公車 50m → 德國國王湖',
    highlight: '霍亨薩爾茲堡要塞・莫札特老城・米拉貝爾花園',
    photo: './images/salzburg.webp',
    labelOffset: [-14, -28],
    tone: 622.25,
  },
  {
    num: '04',
    code: 'DE',
    name: '國王湖',
    en: 'Königssee',
    lat: 47.5892,
    lng: 12.989,
    dates: '5/4 · 跨境一日遊',
    dayIndex: 9,
    leg: '電動遊船＋貝希特斯加登百年鹽礦滑梯',
    highlight: '紅蔥頭教堂・回音壁・德奧阿爾卑斯峽灣',
    photo: './images/koenigssee.jpg',
    labelOffset: [-44, 18],
    tone: 659.25,
  },
  {
    num: '05',
    code: 'AT',
    name: '哈修塔特',
    en: 'Hallstatt',
    lat: 47.5622,
    lng: 13.6494,
    dates: '5/5 · 湖區一日遊',
    dayIndex: 10,
    leg: '5/7 CK Shuttle 跨國直達 → 庫倫洛夫',
    highlight: '湖岸渡輪登島・明信片觀景點・鹽礦小鎮',
    photo: './images/hallstatt.webp',
    labelOffset: [38, 18],
    tone: 698.46,
  },
  {
    num: '06',
    code: 'CZ',
    name: '庫倫洛夫',
    en: 'Český Krumlov',
    lat: 48.8111,
    lng: 14.3159,
    dates: '5/7 · 童話夜宿 1 晚',
    dayIndex: 12,
    leg: 'RegioJet 巴士 2h 45m → 布拉格',
    highlight: '伏爾塔瓦河 S 彎・彩繪塔・無團客藍調夜景',
    photo: './images/krumlov.webp',
    labelOffset: [-14, -20],
    tone: 739.99,
  },
  {
    num: '07',
    code: 'CZ',
    name: '布拉格',
    en: 'Prague',
    lat: 50.0875,
    lng: 14.4213,
    dates: '5/8–5/12 · 5 晚深遊',
    dayIndex: 13,
    leg: 'RJ 73 直達快車 4h 13m → 維也納',
    highlight: '查理大橋日出・布拉格城堡・佩特任纜車',
    photo: './images/prague_charles_bridge.jpg',
    labelOffset: [0, -24],
    tone: 783.99,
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
    leg: 'DDSG 多瑙河遊船 → 杜倫施坦 → 返回維也納賦歸',
    highlight: '梅爾克金色修道院・河谷葡萄梯田・藍塔小鎮',
    photo: './images/wachau.jpg',
    labelOffset: [-12, 20],
    tone: 880.0,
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
    tone: 523.25,
  },
  {
    code: 'HU',
    country: '匈牙利 Hungary',
    cities: '布達佩斯 · 塞切尼溫泉 · 多瑙河夜景',
    nights: '4 晚',
    coords: '47.4979° N, 19.0402° E',
    stopIdx: 1,
    dayIndex: 4,
    tone: 587.33,
  },
  {
    code: 'DE',
    country: '德國 Germany',
    cities: '巴伐利亞國王湖 · 貝希特斯加登百年鹽礦',
    nights: '跨境一日',
    coords: '47.5892° N, 12.9890° E',
    stopIdx: 3,
    dayIndex: 9,
    tone: 659.25,
  },
  {
    code: 'CZ',
    country: '捷克 Czechia',
    cities: '庫倫洛夫 · 布拉格百塔 · 佩特任玻璃纜車',
    nights: '6 晚',
    coords: '50.0875° N, 14.4213° E',
    stopIdx: 6,
    dayIndex: 13,
    tone: 783.99,
  },
];

/**
 * Interactive Competition Centerpiece on Home:
 * Left: 3D Spring-Tilt Holographic Metallic-Foil Rail Pass with 4 country wax stamps
 * Right: True Geographic 3D Central Europe Interactive Map (real Web Mercator CartoDB map tiles,
 *        sub-pixel GPS beacons, elevated 3D parabolic rail arcs, 8 clickable 3D-projected labels,
 *        chronological auto-cruise, and live real-photo telemetry HUD)
 */
export function InteractivePassportStage({ onJumpToDay, onStartAtlasTour, reducedMotion }) {
  const [activeStopIdx, setActiveStopIdx] = useState(0);
  const [autoCruise, setAutoCruise] = useState(!reducedMotion);
  const [stampedCode, setStampedCode] = useState(null);

  const passRef = useRef(null);
  const glWrapRef = useRef(null);
  const pinElsRef = useRef([]);
  const activeStopRef = useRef(0);
  const userYawRef = useRef(0);

  activeStopRef.current = activeStopIdx;
  const activeStop = STOPS[activeStopIdx];
  const activeStamp = STAMPS.find((s) => s.code === activeStop.code) || STAMPS[0];

  useEffect(() => {
    if (!autoCruise || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveStopIdx((prev) => (prev + 1) % STOPS.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [autoCruise, reducedMotion]);

  const handleSelectStop = (idx, pauseCruise = true) => {
    setActiveStopIdx(idx);
    if (pauseCruise) setAutoCruise(false);
    alpineAudio.playChime(STOPS[idx].tone);
  };

  const handleSelectStamp = (stamp) => {
    setActiveStopIdx(stamp.stopIdx);
    setAutoCruise(false);
    setStampedCode(stamp.code);
    alpineAudio.playChime(stamp.tone);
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

  useEffect(() => {
    const container = glWrapRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    let w = container.clientWidth || 620;
    let h = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    const disposables = [];

    // 1. Real Draped Central Europe Web Mercator Map Table
    const mapTexHandle = createCentralEuropeMapTexture(renderer);
    const planeGeo = new THREE.PlaneGeometry(STAGE_MAP_W, STAGE_MAP_H);
    planeGeo.rotateX(-Math.PI / 2);
    const planeMat = new THREE.MeshBasicMaterial({ map: mapTexHandle.texture });
    const mapPlane = new THREE.Mesh(planeGeo, planeMat);
    mapPlane.position.y = 0.04;
    scene.add(mapPlane);
    disposables.push(planeGeo, planeMat);

    // Subtle Architectural Plinth + Champagne Rim Frame
    const plinthGeo = new THREE.BoxGeometry(STAGE_MAP_W + 0.24, 0.16, STAGE_MAP_H + 0.24);
    const plinthMat = new THREE.MeshBasicMaterial({ color: 0x0c221d });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -0.05;
    scene.add(plinth);
    disposables.push(plinthGeo, plinthMat);

    const rimPts = [
      new THREE.Vector3(-STAGE_MAP_W / 2, 0.06, -STAGE_MAP_H / 2),
      new THREE.Vector3(STAGE_MAP_W / 2, 0.06, -STAGE_MAP_H / 2),
      new THREE.Vector3(STAGE_MAP_W / 2, 0.06, STAGE_MAP_H / 2),
      new THREE.Vector3(-STAGE_MAP_W / 2, 0.06, STAGE_MAP_H / 2),
      new THREE.Vector3(-STAGE_MAP_W / 2, 0.06, -STAGE_MAP_H / 2),
    ];
    const rimGeo = new THREE.BufferGeometry().setFromPoints(rimPts);
    const rimMat = new THREE.LineBasicMaterial({ color: 0xe9d6a5, transparent: true, opacity: 0.42 });
    scene.add(new THREE.Line(rimGeo, rimMat));
    disposables.push(rimGeo, rimMat);

    // 2. Exact GPS World Positions for All 8 Real Stops
    const stopWorlds = STOPS.map((st) => {
      const { wx, wz } = geoToWorld(st.lat, st.lng, STAGE_MAP_W, STAGE_MAP_H);
      return new THREE.Vector3(wx, 0.11, wz);
    });

    // 3. Elevated 3D Parabolic Rail & Ferry Arcs
    const legCurves = [];
    const legMats = [];
    for (let i = 0; i < stopWorlds.length; i += 1) {
      const a = stopWorlds[i];
      const b = stopWorlds[(i + 1) % stopWorlds.length];
      const dist = a.distanceTo(b);
      const mid = a.clone().lerp(b, 0.5);
      mid.y += Math.min(1.25, 0.28 + dist * 0.16);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      legCurves.push(curve);

      const arcGeo = new THREE.TubeGeometry(curve, 44, 0.032, 8, false);
      const arcMat = new THREE.MeshBasicMaterial({
        color: 0xe9d6a5,
        transparent: true,
        opacity: 0.45,
      });
      legMats.push(arcMat);
      scene.add(new THREE.Mesh(arcGeo, arcMat));
      disposables.push(arcGeo, arcMat);
    }

    // 4. Glowing City Beacons + Pulsing Active Ring
    const beaconGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const beaconMats = [];
    const beacons = stopWorlds.map((pos) => {
      const mat = new THREE.MeshBasicMaterial({ color: 0x102e28 });
      const mesh = new THREE.Mesh(beaconGeo, mat);
      mesh.position.copy(pos);
      scene.add(mesh);
      beaconMats.push(mat);
      disposables.push(mat);
      return mesh;
    });
    disposables.push(beaconGeo);

    const pulseRingGeo = new THREE.RingGeometry(0.16, 0.25, 32);
    pulseRingGeo.rotateX(-Math.PI / 2);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: 0xf5e6bf,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const pulseRing = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    scene.add(pulseRing);
    disposables.push(pulseRingGeo, pulseRingMat);

    // 5. Express Train Light-Comet Gliding Along the Active Outbound Arc
    const trainGeo = new THREE.SphereGeometry(0.1, 14, 14);
    const trainMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const trainMesh = new THREE.Mesh(trainGeo, trainMat);
    scene.add(trainMesh);
    disposables.push(trainGeo, trainMat);

    // Drag-to-orbit support
    let dragX = null;
    const onDown = (e) => {
      if (e.target.closest('button')) return;
      dragX = e.clientX;
    };
    const onMove = (e) => {
      if (dragX === null) return;
      userYawRef.current += (e.clientX - dragX) * 0.0065;
      userYawRef.current = Math.max(-0.85, Math.min(0.85, userYawRef.current));
      dragX = e.clientX;
    };
    const onUp = () => {
      dragX = null;
    };
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      w = container.clientWidth || 620;
      h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const curLook = new THREE.Vector3(0.2, 0.1, 0.6);
    const curCamPos = new THREE.Vector3(0.2, 8.8, 9.2);
    const projVec = new THREE.Vector3();
    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      const t = clock.getElapsedTime();
      const idx = activeStopRef.current;
      const focusPos = stopWorlds[idx];

      // Keep the real European map cleanly framed while smoothly favoring the focused stop
      const goalLookX = focusPos.x * 0.36;
      const goalLookZ = focusPos.z * 0.36 + 0.55;
      curLook.x += (goalLookX - curLook.x) * 0.055;
      curLook.z += (goalLookZ - curLook.z) * 0.055;

      const yaw = userYawRef.current + Math.sin(t * 0.2) * 0.06;
      const radius = 8.4;
      curCamPos.x += (curLook.x + Math.sin(yaw) * radius - curCamPos.x) * 0.06;
      curCamPos.y += (7.8 - curCamPos.y) * 0.06;
      curCamPos.z += (curLook.z + Math.cos(yaw) * radius - curCamPos.z) * 0.06;

      camera.position.copy(curCamPos);
      camera.lookAt(curLook.x, 0.1, curLook.z);

      for (let i = 0; i < legMats.length; i += 1) {
        if (i === idx) {
          legMats[i].color.setHex(0xc85d28);
          legMats[i].opacity = 0.98;
        } else {
          legMats[i].color.setHex(0x102e28);
          legMats[i].opacity = 0.42;
        }
      }

      beacons.forEach((b, i) => {
        const isCur = i === idx;
        const s = isCur ? 1.45 : 0.95;
        b.scale.set(s, s, s);
        beaconMats[i].color.setHex(isCur ? 0xc85d28 : 0x102e28);
      });

      pulseRing.position.set(focusPos.x, focusPos.y + 0.02, focusPos.z);
      const pulse = 1 + ((t * 1.05) % 1) * 1.5;
      pulseRing.scale.set(pulse, pulse, pulse);
      pulseRingMat.color.setHex(0xc85d28);
      pulseRingMat.opacity = Math.max(0, 0.9 * (1 - ((t * 1.05) % 1)));

      const trainU = (t * 0.32) % 1;
      trainMesh.position.copy(legCurves[idx].getPointAt(trainU));

      renderer.render(scene, camera);

      for (let i = 0; i < stopWorlds.length; i += 1) {
        const el = pinElsRef.current[i];
        if (!el) continue;
        projVec.copy(stopWorlds[i]);
        projVec.y += 0.16;
        projVec.project(camera);
        const sx = (projVec.x * 0.5 + 0.5) * w + STOPS[i].labelOffset[0];
        const sy = (-projVec.y * 0.5 + 0.5) * h + STOPS[i].labelOffset[1];
        const visible = projVec.z < 1 && sx > 12 && sx < w - 12 && sy > 12 && sy < h - 12;
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        el.style.opacity = visible ? '1' : '0';
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      mapTexHandle.dispose();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <section className="passport-stage-section" aria-labelledby="passport-stage-title">
      <div className="shell">
        <div className="passport-stage-grid">
          {/* LEFT: Interactive 3D Holographic Metallic-Foil Rail Pass */}
          <div className="passport-col">
            <span className="sp-en-kicker">INTERACTIVE DIGITAL RAIL PASS · 2027</span>
            <h2 id="passport-stage-title" className="passport-stage-title">
              中歐四國互動護照與 3D 實景航線
            </h2>
            <p className="passport-stage-sub">
              點擊四國郵戳或右側真實歐洲地圖上任一座城市座標，鏡頭即時飛越奧匈德捷真實疆界與河谷，預覽每一站的交通銜接與實景。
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
                  <span>前往{activeStop.name}行程</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: True Geographic 3D Central Europe Interactive Map */}
          <div className="terrain-preview-card">
            <div className="terrain-preview-head">
              <div>
                <span className="terrain-live-dot" aria-hidden="true" />
                <strong>奧匈德捷 3D 真實地理鐵道圖 · 8 站 1,420 km</strong>
              </div>
              <div className="terrain-head-controls">
                <button
                  type="button"
                  className={`terrain-mini-btn ${autoCruise ? 'is-on' : ''}`}
                  onClick={() => setAutoCruise((v) => !v)}
                  aria-label={autoCruise ? '暫停自動巡航' : '開啟自動巡航'}
                >
                  {autoCruise ? <Pause size={12} weight="fill" /> : <Play size={12} weight="fill" />}
                  <span>{autoCruise ? '巡航中' : '自動巡航'}</span>
                </button>
                <span className="terrain-drag-hint">
                  <Compass size={13} weight="bold" aria-hidden="true" />
                  拖曳旋轉
                </span>
              </div>
            </div>

            <div className="terrain-stage-wrap">
              <div ref={glWrapRef} className="terrain-gl-canvas" />

              {/* 8 Clickable 3D-Projected City Pins */}
              <div className="terrain-pins-layer" role="group" aria-label="中歐 8 站 3D 互動座標">
                {STOPS.map((st, i) => {
                  const isCur = i === activeStopIdx;
                  return (
                    <button
                      key={st.num}
                      ref={(el) => {
                        pinElsRef.current[i] = el;
                      }}
                      type="button"
                      className={`terrain-city-pin ${isCur ? 'is-active' : ''}`}
                      onClick={() => handleSelectStop(i)}
                    >
                      <em>{st.num}</em>
                      <span>{st.name}</span>
                    </button>
                  );
                })}
              </div>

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
                  <p className="tsh-hi">{activeStop.highlight}</p>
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
              <span>真實 Web Mercator 歐洲底圖 × GPS 精準座標，點擊任一城市即飛往該站</span>
              <button type="button" className="terrain-launch-btn" onClick={onStartAtlasTour}>
                <Cube size={15} weight="bold" aria-hidden="true" />
                <span>全螢幕 3D 飛行巡禮</span>
                <Play size={12} weight="fill" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
