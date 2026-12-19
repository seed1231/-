import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, Cube, Play, Stamp } from '@phosphor-icons/react';
import { alpineAudio } from '../utils/alpineAudio';

const STAMPS = [
  {
    code: 'AT',
    country: '奧地利 Austria',
    cities: '維也納 · 薩爾茲堡 · 哈修塔特 · 瓦豪河谷',
    nights: '9 晚',
    coords: '48.2082° N, 16.3738° E',
    camAz: -0.22,
    camTarget: [0.3, 0.35],
    dayIndex: 1,
    tone: 523.25,
  },
  {
    code: 'HU',
    country: '匈牙利 Hungary',
    cities: '布達佩斯 · 塞切尼溫泉 · 多瑙河夜景',
    nights: '4 晚',
    coords: '47.4979° N, 19.0402° E',
    camAz: 0.42,
    camTarget: [2.4, 0.85],
    dayIndex: 4,
    tone: 587.33,
  },
  {
    code: 'DE',
    country: '德國 Germany',
    cities: '巴伐利亞國王湖 · 貝希特斯加登百年鹽礦',
    nights: '跨境一日',
    coords: '47.5892° N, 12.9890° E',
    camAz: -0.68,
    camTarget: [-2.3, 1.35],
    dayIndex: 9,
    tone: 659.25,
  },
  {
    code: 'CZ',
    country: '捷克 Czechia',
    cities: '庫倫洛夫 · 布拉格百塔 · 佩特任玻璃纜車',
    nights: '6 晚',
    coords: '50.0875° N, 14.4213° E',
    camAz: -0.1,
    camTarget: [-0.8, -1.65],
    dayIndex: 13,
    tone: 783.99,
  },
];

// Sculpted elevation function matching Central Europe geography
function terrainY(x, z) {
  const alps = 1.65 * Math.exp(-((x + 2.2) ** 2 / 7.5 + (z - 1.5) ** 2 / 3.8));
  const salzburg = 1.15 * Math.exp(-((x + 0.6) ** 2 / 5.2 + (z - 1.2) ** 2 / 3.2));
  const bohemia = 0.65 * Math.exp(-((x + 1.0) ** 2 / 5.5 + (z + 1.3) ** 2 / 4.2));
  const carpathian = 0.72 * Math.exp(-((x - 2.6) ** 2 / 6.2 + (z - 0.1) ** 2 / 5.0));
  const ripples = 0.08 * Math.sin(x * 1.4 + z * 0.9) * Math.cos(z * 1.2);
  return Math.max(0.05, alps + salzburg + bohemia + carpathian + ripples);
}

/**
 * Interactive Competition Centerpiece on Home:
 * Left: 3D Spring-Tilt Holographic Foil Rail Pass with interactive country wax-stamp selector
 * Right: Live Three.js GLSL Topographic Contour Elevation Terrain + Animated Golden Express Light-Comet
 */
export function InteractivePassportStage({ onJumpToDay, onStartAtlasTour, reducedMotion }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [stampedCode, setStampedCode] = useState(null);
  const passRef = useRef(null);
  const glWrapRef = useRef(null);
  const camGoalRef = useRef({ az: STAMPS[0].camAz, tx: STAMPS[0].camTarget[0], tz: STAMPS[0].camTarget[1] });

  const activeStamp = STAMPS[activeIdx];

  const handleSelectStamp = (idx) => {
    setActiveIdx(idx);
    setStampedCode(STAMPS[idx].code);
    camGoalRef.current = {
      az: STAMPS[idx].camAz,
      tx: STAMPS[idx].camTarget[0],
      tz: STAMPS[idx].camTarget[1],
    };
    alpineAudio.playChime(STAMPS[idx].tone);
    window.setTimeout(() => setStampedCode(null), 460);
  };

  // True 3D holographic metallic foil tilt on the Digital Rail Pass
  const handlePassMove = (e) => {
    if (reducedMotion || !passRef.current) return;
    const rect = passRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 16;
    passRef.current.style.setProperty('--hx', `${Math.round(px * 100)}%`);
    passRef.current.style.setProperty('--hy', `${Math.round(py * 100)}%`);
    passRef.current.style.setProperty('--foil-angle', `${Math.round(px * 260 + 40)}deg`);
    passRef.current.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handlePassLeave = () => {
    if (!passRef.current) return;
    passRef.current.style.transform = '';
  };

  // Live Embedded Three.js GLSL Topographic Contour Terrain + Glowing Golden Express Comet
  useEffect(() => {
    const container = glWrapRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const w = container.clientWidth || 540;
    const h = container.clientHeight || 380;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 80);

    // 1. Custom GLSL Topographic Elevation Contour Mesh
    const planeGeo = new THREE.PlaneGeometry(11, 7.2, 88, 60);
    planeGeo.rotateX(-Math.PI / 2);
    const posAttr = planeGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i += 1) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      posAttr.setY(i, terrainY(vx, vz));
    }
    planeGeo.computeVertexNormals();

    const terrainUniforms = {
      uTime: { value: 0 },
    };
    const terrainMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: terrainUniforms,
      vertexShader: `
        varying float vElev;
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vElev = position.y;
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying float vElev;
        varying vec2 vUv;
        varying vec3 vNormal;
        uniform float uTime;

        void main() {
          // Animated glowing elevation iso-contour rings
          float contourFreq = 11.5;
          float wave = abs(fract(vElev * contourFreq - uTime * 0.08) - 0.5);
          float contourLine = 1.0 - smoothstep(0.025, 0.075, wave);

          vec3 baseDark = vec3(0.055, 0.165, 0.145);
          vec3 midPine = vec3(0.14, 0.34, 0.26);
          vec3 peakGold = vec3(0.914, 0.839, 0.647);

          float hNorm = clamp(vElev / 2.2, 0.0, 1.0);
          vec3 col = mix(baseDark, midPine, hNorm);
          col = mix(col, peakGold, contourLine * (0.28 + hNorm * 0.58));

          // Soft circular edge vignette so terrain floats cleanly in dark space
          float edge = smoothstep(0.52, 0.22, length(vUv - 0.5));
          gl_FragColor = vec4(col, edge * 0.95);
        }
      `,
    });
    const terrainMesh = new THREE.Mesh(planeGeo, terrainMat);
    scene.add(terrainMesh);

    // 2. Real 3D Route Curve (Vienna -> Budapest -> Salzburg -> Hallstatt -> CK -> Prague -> Vienna)
    const routeCoords = [
      [0.6, 0.35],   // Vienna
      [2.6, 0.95],   // Budapest
      [-1.7, 1.15],  // Salzburg / Alps
      [-2.35, 1.45], // Königssee
      [-1.1, 1.38],  // Hallstatt
      [-0.75, -0.3], // CK
      [-0.85, -1.85],// Prague
      [0.6, 0.35],   // Back to Vienna
    ];

    const curvePts = routeCoords.map(([x, z]) => new THREE.Vector3(x, terrainY(x, z) + 0.38, z));
    const routeCurve = new THREE.CatmullRomCurve3(curvePts, false, 'catmullrom', 0.45);
    const tubeGeo = new THREE.TubeGeometry(routeCurve, 140, 0.032, 8, false);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: 0xe9d6a5,
      transparent: true,
      opacity: 0.78,
    });
    const routeTube = new THREE.Mesh(tubeGeo, tubeMat);
    scene.add(routeTube);

    // 3. Glowing Node Beacons at Each Key City
    const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xf5e6bf });
    const beacons = routeCoords.slice(0, -1).map(([x, z]) => {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      m.position.set(x, terrainY(x, z) + 0.38, z);
      scene.add(m);
      return m;
    });

    // 4. Animated Golden Express Train Light-Comet Gliding Along the 3D Loop
    const cometGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const cometMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const comet = new THREE.Mesh(cometGeo, cometMat);
    scene.add(comet);

    const haloGeo = new THREE.RingGeometry(0.2, 0.32, 24);
    haloGeo.rotateX(-Math.PI / 2);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xe9d6a5,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    scene.add(halo);

    // Drag-to-orbit support
    let dragX = null;
    let userAzOffset = 0;
    const onDown = (e) => {
      dragX = e.clientX;
    };
    const onMove = (e) => {
      if (dragX === null) return;
      userAzOffset += (e.clientX - dragX) * 0.008;
      dragX = e.clientX;
    };
    const onUp = () => {
      dragX = null;
    };
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      const nw = container.clientWidth || 540;
      const nh = container.clientHeight || 380;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    const curCam = { az: -0.22, tx: 0.3, tz: 0.35 };
    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      const t = clock.getElapsedTime();
      terrainUniforms.uTime.value = t;

      const goal = camGoalRef.current;
      curCam.az += (goal.az + userAzOffset + Math.sin(t * 0.25) * 0.14 - curCam.az) * 0.04;
      curCam.tx += (goal.tx * 0.35 - curCam.tx) * 0.045;
      curCam.tz += (goal.tz * 0.35 - curCam.tz) * 0.045;

      const radius = 8.4;
      camera.position.set(
        curCam.tx + Math.sin(curCam.az) * radius,
        5.3,
        curCam.tz + Math.cos(curCam.az) * radius
      );
      camera.lookAt(curCam.tx, 0.55, curCam.tz);

      // Move golden express comet along route
      const u = (t * 0.065) % 1;
      const pt = routeCurve.getPointAt(u);
      comet.position.copy(pt);
      halo.position.set(pt.x, pt.y - 0.05, pt.z);
      const pulse = 1 + Math.sin(t * 5) * 0.22;
      halo.scale.set(pulse, pulse, pulse);

      renderer.render(scene, camera);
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
      planeGeo.dispose();
      terrainMat.dispose();
      tubeGeo.dispose();
      tubeMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      cometGeo.dispose();
      cometMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      beacons.forEach((b) => scene.remove(b));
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
              中歐四國互動護照與 3D 地形航線
            </h2>
            <p className="passport-stage-sub">
              滑鼠移動感受雷射燙金鐵道票卡光澤，點選四國郵戳即時切換右側 Three.js GLSL 立體山脈鏡頭。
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

              {/* 4 Interactive Passport Wax Stamps */}
              <div className="passport-stamps-row" role="tablist" aria-label="切換四國焦點">
                {STAMPS.map((st, idx) => (
                  <button
                    key={st.code}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    className={`passport-stamp-btn ${idx === activeIdx ? 'is-active' : ''} ${stampedCode === st.code ? 'is-stamping' : ''}`}
                    onClick={() => handleSelectStamp(idx)}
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
                  onClick={() => onJumpToDay(activeStamp.dayIndex)}
                >
                  <span>前往該國首日</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Interactive GLSL 3D Topographic Contour Terrain */}
          <div className="terrain-preview-card">
            <div className="terrain-preview-head">
              <div>
                <span className="terrain-live-dot" aria-hidden="true" />
                <strong>LIVE THREE.JS · GLSL 等高線立體航線</strong>
              </div>
              <small>可拖曳旋轉視角</small>
            </div>

            <div ref={glWrapRef} className="terrain-gl-canvas" />

            <div className="terrain-preview-foot">
              <span>黃金光點即時沿奧匈德捷 22 日真實環線移動</span>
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
