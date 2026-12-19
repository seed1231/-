import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { BORDER_POLYLINES } from '../data/mapGeometry';
import { COUNTRY_LABELS, PLACES, ROUTE_PATHS } from '../data/media';

// Convert SVG map coordinate [0..592, 0..320] to 3D world space
function toWorld(x, y) {
  const wx = (x - 296) * 0.046;
  const wz = (y - 160) * 0.046;
  return { wx, wz };
}

// Sculpted procedural Central Europe elevation model:
// Alpine range peaks around Salzburg / Hallstatt / Tyrol, gentler Bohemian hills, flat Danube plains
function getElevation(wx, wz) {
  // Alpine core ridge (south-west Austria & Salzkammergut)
  const alp1 = 1.42 * Math.exp(-((wx + 5.8) ** 2 / 24 + (wz - 4.4) ** 2 / 7.5));
  const alp2 = 1.15 * Math.exp(-((wx + 2.2) ** 2 / 14 + (wz - 5.1) ** 2 / 6.2));
  const alp3 = 0.78 * Math.exp(-((wx + 9.8) ** 2 / 18 + (wz - 4.8) ** 2 / 9.0));
  // Bohemian Forest / Šumava near Český Krumlov
  const bohemia = 0.56 * Math.exp(-((wx + 3.0) ** 2 / 12 + (wz - 0.1) ** 2 / 7.0));
  // Northern Czech hills around Prague
  const pragueHills = 0.36 * Math.exp(-((wx + 2.5) ** 2 / 22 + (wz + 4.4) ** 2 / 8.0));
  // Carpathian foothills north-east of Budapest
  const carpathian = 0.58 * Math.exp(-((wx - 9.5) ** 2 / 22 + (wz + 0.8) ** 2 / 14.0));
  // Fine topographic modulation
  const detail =
    0.11 * Math.sin(wx * 0.85 + wz * 0.4) * Math.cos(wz * 0.9 - wx * 0.3) +
    0.06 * Math.sin(wx * 1.9 - wz * 1.5);

  return Math.max(0.02, alp1 + alp2 + alp3 + bohemia + pragueHills + carpathian + detail + 0.08);
}

// Quadratic Bezier curve elevated gracefully above the terrain
function buildRouteCurve(route) {
  const fromPlace = PLACES.find((p) => p.name === route.cities[0]);
  const toPlace = PLACES.find((p) => p.name === route.cities[1]);
  const p0 = toWorld(fromPlace.x, fromPlace.y);
  const pm = toWorld(route.ctrl[0], route.ctrl[1]);
  const p2 = toWorld(toPlace.x, toPlace.y);

  const pts = [];
  const steps = 40;
  const dist = Math.hypot(p2.wx - p0.wx, p2.wz - p0.wz);
  const arcLift = Math.min(2.35, 0.55 + dist * 0.14);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const wx = inv * inv * p0.wx + 2 * inv * t * pm.wx + t * t * p2.wx;
    const wz = inv * inv * p0.wz + 2 * inv * t * pm.wz + t * t * p2.wz;
    const ground = getElevation(wx, wz);
    const lift = Math.sin(t * Math.PI) * arcLift + 0.14;
    pts.push(new THREE.Vector3(wx, ground + lift, wz));
  }
  return new THREE.CatmullRomCurve3(pts);
}

function getDefaultCamera(viewportWidth) {
  const isCompact = viewportWidth < 680;
  return {
    azimuth: -0.14,
    polar: isCompact ? 0.88 : 0.92,
    distance: isCompact ? 30.5 : 23.8,
    targetX: -0.45,
    targetY: 0.35,
    targetZ: 0.45,
  };
}

export function RouteMap3D({
  selectedCity,
  onSelectCity,
  tourState,
  resetSignal,
  reducedMotion,
  onWebGLFallback,
}) {
  const mountRef = useRef(null);
  const labelRefs = useRef({});
  const countryRefs = useRef({});
  const apiRef = useRef(null);
  const initialCityMountRef = useRef(true);
  const [hoveredCity, setHoveredCity] = useState(null);

  // Store latest callback & state in refs for Three.js loop
  const propsRef = useRef({ selectedCity, onSelectCity, tourState, reducedMotion });
  propsRef.current = { selectedCity, onSelectCity, tourState, reducedMotion };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLFallback?.();
      return undefined;
    }

    const width = mount.clientWidth || 960;
    const height = mount.clientHeight || 540;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#0d2621', 0.022);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 120);

    // Lighting — golden-hour Alpine sun + cool emerald zenith fill
    const ambient = new THREE.AmbientLight('#8fb5a1', 0.85);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight('#f6e2b3', 1.65);
    sun.position.set(14, 18, 10);
    scene.add(sun);

    const rim = new THREE.DirectionalLight('#3b8a6b', 0.85);
    rim.position.set(-16, 10, -12);
    scene.add(rim);

    // 1. Sculpted 3D Alpine Terrain Relief Mesh
    const terrainGeo = new THREE.PlaneGeometry(34, 22, 128, 84);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);
    const cLow = new THREE.Color('#0f2d26');
    const cMid = new THREE.Color('#1d4b3a');
    const cHigh = new THREE.Color('#34634f');
    const cPeak = new THREE.Color('#70856f');
    const tmpColor = new THREE.Color();

    for (let i = 0; i < posAttr.count; i++) {
      const wx = posAttr.getX(i);
      const wz = posAttr.getZ(i);
      const h = getElevation(wx, wz);
      posAttr.setY(i, h);

      const t = Math.min(1, h / 1.55);
      if (t < 0.35) {
        tmpColor.lerpColors(cLow, cMid, t / 0.35);
      } else if (t < 0.72) {
        tmpColor.lerpColors(cMid, cHigh, (t - 0.35) / 0.37);
      } else {
        tmpColor.lerpColors(cHigh, cPeak, (t - 0.72) / 0.28);
      }
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.08,
      flatShading: false,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    // Subtle architectural contour wireframe overlay
    const wireGeo = new THREE.PlaneGeometry(34, 22, 48, 32);
    wireGeo.rotateX(-Math.PI / 2);
    const wirePos = wireGeo.attributes.position;
    for (let i = 0; i < wirePos.count; i++) {
      const wx = wirePos.getX(i);
      const wz = wirePos.getZ(i);
      wirePos.setY(i, getElevation(wx, wz) + 0.015);
    }
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#5c8c75',
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wireMesh);

    // 2. Natural Earth Country Borders projected onto terrain
    const borderGroup = new THREE.Group();
    const borderGeos = [];
    const borderMat = new THREE.LineBasicMaterial({
      color: '#9fc0ac',
      transparent: true,
      opacity: 0.48,
    });

    BORDER_POLYLINES.forEach((poly) => {
      const pts = poly.map(([x, y]) => {
        const { wx, wz } = toWorld(x, y);
        return new THREE.Vector3(wx, getElevation(wx, wz) + 0.055, wz);
      });
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      borderGeos.push(geo);
      borderGroup.add(new THREE.Line(geo, borderMat));
    });
    scene.add(borderGroup);

    // 3. Elevated 3D Route Arcs
    const routeMeshes = [];
    const routeCurves = [];
    const routeGroup = new THREE.Group();

    ROUTE_PATHS.forEach((route) => {
      const curve = buildRouteCurve(route);
      routeCurves.push(curve);

      const tubeGeo = new THREE.TubeGeometry(curve, 48, route.branch ? 0.036 : 0.052, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: route.branch ? '#c97b42' : '#d4c08c',
        emissive: route.branch ? '#7d4117' : '#4a3d1f',
        emissiveIntensity: 0.35,
        roughness: 0.35,
        metalness: 0.3,
        transparent: true,
        opacity: route.branch ? 0.72 : 0.85,
      });
      const mesh = new THREE.Mesh(tubeGeo, tubeMat);
      routeGroup.add(mesh);
      routeMeshes.push({ mesh, geo: tubeGeo, mat: tubeMat, route });
    });
    scene.add(routeGroup);

    // Active tour glowing trail & traveler comet
    const activeTrailMat = new THREE.MeshBasicMaterial({
      color: '#f7d58b',
      transparent: true,
      opacity: 0.96,
    });
    let activeTrailMesh = null;

    const travelerGroup = new THREE.Group();
    const travelerCoreGeo = new THREE.SphereGeometry(0.18, 20, 20);
    const travelerCoreMat = new THREE.MeshBasicMaterial({ color: '#fff4cf' });
    const travelerCore = new THREE.Mesh(travelerCoreGeo, travelerCoreMat);
    const travelerHaloGeo = new THREE.SphereGeometry(0.34, 20, 20);
    const travelerHaloMat = new THREE.MeshBasicMaterial({
      color: '#e5924a',
      transparent: true,
      opacity: 0.42,
    });
    const travelerHalo = new THREE.Mesh(travelerHaloGeo, travelerHaloMat);
    travelerGroup.add(travelerCore, travelerHalo);
    travelerGroup.visible = false;
    scene.add(travelerGroup);

    // 4. Interactive 3D City Beacons
    const pinGroup = new THREE.Group();
    const hitTargets = [];
    const beaconMap = new Map();

    const sphereGeo = new THREE.SphereGeometry(0.16, 20, 20);
    const ringGeo = new THREE.RingGeometry(0.24, 0.33, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const pulseGeo = new THREE.RingGeometry(0.22, 0.28, 32);
    pulseGeo.rotateX(-Math.PI / 2);
    const stemGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.52, 8);
    const hitGeo = new THREE.SphereGeometry(0.55, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    PLACES.forEach((place) => {
      const { wx, wz } = toWorld(place.x, place.y);
      const wy = getElevation(wx, wz);

      const group = new THREE.Group();
      group.position.set(wx, wy, wz);

      const isDayTrip = place.type === 'daytrip';
      const stemMat = new THREE.MeshBasicMaterial({
        color: isDayTrip ? '#e59a5c' : '#e9d6a5',
        transparent: true,
        opacity: 0.85,
      });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.28;

      const nodeMat = new THREE.MeshStandardMaterial({
        color: isDayTrip ? '#e5924a' : '#f3e3b4',
        emissive: isDayTrip ? '#a85d2d' : '#7c6430',
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.2,
      });
      const node = new THREE.Mesh(sphereGeo, nodeMat);
      node.position.y = 0.56;

      const ringMat = new THREE.MeshBasicMaterial({
        color: isDayTrip ? '#e5924a' : '#e9d6a5',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.07;

      const pulseMat = new THREE.MeshBasicMaterial({
        color: '#f5e4b5',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      });
      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      pulse.position.y = 0.08;

      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.position.y = 0.45;
      hit.userData.city = place.name;
      hitTargets.push(hit);

      group.add(stem, node, ring, pulse, hit);
      pinGroup.add(group);
      beaconMap.set(place.name, {
        place,
        group,
        node,
        nodeMat,
        ring,
        ringMat,
        pulse,
        pulseMat,
        stemMat,
        worldPos: new THREE.Vector3(wx, wy + 0.85, wz),
      });
    });
    scene.add(pinGroup);

    // Precompute country label 3D positions
    const countryWorld = COUNTRY_LABELS.map((c) => {
      const { wx, wz } = toWorld(c.x, c.y);
      return {
        ...c,
        pos: new THREE.Vector3(wx, getElevation(wx, wz) + 0.16, wz),
      };
    });

    // Camera Orbit Controller state (tweenable with GSAP!)
    const camState = getDefaultCamera(width);
    const lookTarget = new THREE.Vector3(camState.targetX, camState.targetY, camState.targetZ);

    function applyCamera() {
      const sinP = Math.sin(camState.polar);
      camera.position.set(
        camState.targetX + camState.distance * sinP * Math.sin(camState.azimuth),
        camState.targetY + camState.distance * Math.cos(camState.polar),
        camState.targetZ + camState.distance * sinP * Math.cos(camState.azimuth)
      );
      lookTarget.set(camState.targetX, camState.targetY, camState.targetZ);
      camera.lookAt(lookTarget);
    }
    applyCamera();

    // Drag to orbit + scroll/pinch zoom
    let dragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPos = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const getCityAtPointer = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      return hits.length > 0 ? hits[0].object.userData.city : null;
    };

    const onPointerDown = (e) => {
      dragging = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      lastPos = { x: e.clientX, y: e.clientY };
      gsap.killTweensOf(camState);
    };

    const onPointerMove = (e) => {
      if (dragging) {
        const dx = e.clientX - lastPos.x;
        const dy = e.clientY - lastPos.y;
        lastPos = { x: e.clientX, y: e.clientY };
        camState.azimuth = Math.max(-1.05, Math.min(1.05, camState.azimuth - dx * 0.0055));
        camState.polar = Math.max(0.52, Math.min(1.26, camState.polar - dy * 0.0045));
      } else {
        const hitCity = getCityAtPointer(e.clientX, e.clientY);
        renderer.domElement.style.cursor = hitCity ? 'pointer' : 'grab';
        setHoveredCity((prev) => (prev === hitCity ? prev : hitCity));
      }
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved < 6) {
        const hitCity = getCityAtPointer(e.clientX, e.clientY);
        if (hitCity) {
          propsRef.current.onSelectCity?.(hitCity);
        }
      }
    };

    const onWheel = (e) => {
      // Allow normal page scroll unless Shift/Ctrl or user deliberately scrolls inside zoomed map
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      gsap.killTweensOf(camState);
      camState.distance = Math.max(11.5, Math.min(28, camState.distance + e.deltaY * 0.015));
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    // Expose camera fly-to & zoom helpers via ref
    apiRef.current = {
      focusCity(cityName) {
        const b = beaconMap.get(cityName);
        if (!b) return;
        const { wx, wz } = toWorld(b.place.x, b.place.y);
        const wy = getElevation(wx, wz);
        const dur = propsRef.current.reducedMotion ? 0 : 0.9;
        const curWidth = mount.clientWidth || 960;
        gsap.to(camState, {
          targetX: wx * 0.58,
          targetY: wy * 0.45 + 0.25,
          targetZ: wz * 0.58 + 0.35,
          distance: curWidth < 680 ? 22.5 : 17.5,
          polar: 0.86,
          azimuth: -wx * 0.028,
          duration: dur,
          ease: 'power3.out',
          overwrite: true,
        });
      },
      resetView() {
        const dur = propsRef.current.reducedMotion ? 0 : 0.9;
        const curWidth = mount.clientWidth || 960;
        gsap.to(camState, {
          ...getDefaultCamera(curWidth),
          duration: dur,
          ease: 'power3.out',
          overwrite: true,
        });
      },
      zoom(delta) {
        gsap.to(camState, {
          distance: Math.max(11.5, Math.min(27, camState.distance + delta)),
          duration: 0.45,
          ease: 'power2.out',
          overwrite: true,
        });
      },
    };

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 960;
      const h = mount.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);

    // Reusable projection vector
    const projVec = new THREE.Vector3();
    let rafId = 0;
    const clock = new THREE.Clock();
    let lastTrailSignature = '';

    const updateTourVisual = () => {
      const tour = propsRef.current.tourState;
      if (!tour || !tour.playing || tour.segment == null) {
        travelerGroup.visible = false;
        if (activeTrailMesh) {
          scene.remove(activeTrailMesh);
          activeTrailMesh.geometry.dispose();
          activeTrailMesh = null;
          lastTrailSignature = '';
        }
        return;
      }

      const curve = routeCurves[tour.segment];
      if (!curve) return;

      const u = tour.back ? 1 - tour.progress : tour.progress;
      const pos = curve.getPointAt(Math.max(0, Math.min(1, u)));
      travelerGroup.visible = true;
      travelerGroup.position.copy(pos);

      const sig = `${tour.segment}-${tour.back}-${Math.round(tour.progress * 40)}`;
      if (sig !== lastTrailSignature && tour.progress > 0.02) {
        lastTrailSignature = sig;
        if (activeTrailMesh) {
          scene.remove(activeTrailMesh);
          activeTrailMesh.geometry.dispose();
        }
        const subCount = Math.max(3, Math.round(tour.progress * 32));
        const trailPts = [];
        for (let i = 0; i <= subCount; i++) {
          const frac = (i / subCount) * tour.progress;
          const t = tour.back ? 1 - frac : frac;
          trailPts.push(curve.getPointAt(Math.max(0, Math.min(1, t))));
        }
        const subCurve = new THREE.CatmullRomCurve3(trailPts);
        const subGeo = new THREE.TubeGeometry(subCurve, subCount * 2, 0.072, 8, false);
        activeTrailMesh = new THREE.Mesh(subGeo, activeTrailMat);
        scene.add(activeTrailMesh);
      }
    };

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const { selectedCity: activeCity, reducedMotion: rm } = propsRef.current;

      applyCamera();
      updateTourVisual();

      // Highlight connected routes
      routeMeshes.forEach(({ mat, route }) => {
        const connected = route.cities.includes(activeCity);
        const targetOpacity = connected ? 0.98 : route.branch ? 0.42 : 0.48;
        const targetEmissive = connected ? 0.85 : 0.2;
        mat.opacity += (targetOpacity - mat.opacity) * 0.12;
        mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.12;
      });

      // Animate city beacons & project HTML overlay labels
      const w = renderer.domElement.clientWidth;
      const h = renderer.domElement.clientHeight;

      beaconMap.forEach((b, cityName) => {
        const isActive = cityName === activeCity;
        const targetScale = isActive ? 1.48 : 1.0;
        b.node.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        b.nodeMat.emissiveIntensity = isActive ? 1.15 : 0.45;
        b.ringMat.opacity = isActive ? 0.98 : 0.48;

        if (isActive && !rm) {
          const cycle = (elapsed * 0.85) % 1;
          const s = 1 + cycle * 2.4;
          b.pulse.scale.set(s, s, s);
          b.pulseMat.opacity = (1 - cycle) * 0.72;
        } else {
          b.pulseMat.opacity = 0;
        }

        const labelEl = labelRefs.current[cityName];
        if (labelEl) {
          projVec.copy(b.worldPos).project(camera);
          const visible = projVec.z < 1 && projVec.x > -1.08 && projVec.x < 1.08 && projVec.y > -1.08 && projVec.y < 1.08;
          if (visible) {
            const sx = (projVec.x * 0.5 + 0.5) * w;
            const sy = (-projVec.y * 0.5 + 0.5) * h;
            labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
            labelEl.style.opacity = '1';
          } else {
            labelEl.style.opacity = '0';
          }
        }
      });

      // Project country watermarks
      countryWorld.forEach((c) => {
        const el = countryRefs.current[c.name];
        if (!el) return;
        projVec.copy(c.pos).project(camera);
        if (projVec.z < 1) {
          const sx = (projVec.x * 0.5 + 0.5) * w;
          const sy = (-projVec.y * 0.5 + 0.5) * h;
          el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          el.style.opacity = '0.52';
        } else {
          el.style.opacity = '0';
        }
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      gsap.killTweensOf(camState);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);

      terrainGeo.dispose();
      terrainMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      borderGeos.forEach((g) => g.dispose());
      borderMat.dispose();
      routeMeshes.forEach(({ geo, mat }) => {
        geo.dispose();
        mat.dispose();
      });
      if (activeTrailMesh) activeTrailMesh.geometry.dispose();
      activeTrailMat.dispose();
      travelerCoreGeo.dispose();
      travelerCoreMat.dispose();
      travelerHaloGeo.dispose();
      travelerHaloMat.dispose();
      sphereGeo.dispose();
      ringGeo.dispose();
      pulseGeo.dispose();
      stemGeo.dispose();
      hitGeo.dispose();
      hitMat.dispose();
      beaconMap.forEach((b) => {
        b.nodeMat.dispose();
        b.ringMat.dispose();
        b.pulseMat.dispose();
        b.stemMat.dispose();
      });
      renderer.dispose();
      if (dom.parentNode === mount) mount.removeChild(dom);
      apiRef.current = null;
    };
  }, [onWebGLFallback]);

  // Smooth GSAP camera fly-to whenever user changes city (keep panoramic view on initial mount)
  useEffect(() => {
    if (initialCityMountRef.current) {
      initialCityMountRef.current = false;
      return;
    }
    if (!apiRef.current || tourState?.playing) return;
    apiRef.current.focusCity(selectedCity);
  }, [selectedCity, tourState?.playing]);

  // Respond to reset view signal
  useEffect(() => {
    if (resetSignal > 0) {
      apiRef.current?.resetView();
    }
  }, [resetSignal]);

  return (
    <div className="atlas-canvas-wrap">
      <div
        ref={mountRef}
        className="atlas-webgl"
        role="img"
        aria-label="中歐四國 3D 互動地形與蜜月路線地圖，可拖曳旋轉並點選城市地標"
      />

      {/* Projected Country Watermarks */}
      <div className="atlas-overlay-layer" aria-hidden="true">
        {COUNTRY_LABELS.map((c) => (
          <span
            key={c.name}
            ref={(el) => {
              countryRefs.current[c.name] = el;
            }}
            className="atlas-country-tag"
          >
            {c.name}
          </span>
        ))}
      </div>

      {/* Projected Interactive City Pills */}
      <div className="atlas-pins-layer">
        {PLACES.map((place) => {
          const active = selectedCity === place.name;
          const hovered = hoveredCity === place.name;
          return (
            <button
              key={place.name}
              ref={(el) => {
                labelRefs.current[place.name] = el;
              }}
              type="button"
              className={`atlas-pin-tag ${active ? 'is-active' : ''} ${hovered ? 'is-hovered' : ''} ${
                place.type === 'daytrip' ? 'is-branch' : ''
              }`}
              onClick={() => onSelectCity(place.name)}
              aria-pressed={active}
            >
              <span className="atlas-pin-dot" aria-hidden="true" />
              <span className="atlas-pin-zh">{place.name}</span>
            </button>
          );
        })}
      </div>

      {/* Subtle Zoom Controls */}
      <div className="atlas-zoom-controls" aria-label="縮放控制">
        <button
          type="button"
          className="atlas-zoom-btn"
          onClick={() => apiRef.current?.zoom(-3.2)}
          aria-label="放大地圖"
        >
          +
        </button>
        <button
          type="button"
          className="atlas-zoom-btn"
          onClick={() => apiRef.current?.zoom(3.2)}
          aria-label="縮小地圖"
        >
          −
        </button>
      </div>
    </div>
  );
}
