import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { PLACES, ROUTE_PATHS } from '../data/media';
import { createCentralEuropeMapTexture, geoToWorld } from '../utils/centralEuropeMapTexture';

// Exact aspect ratio of our 5x4 Web Mercator tile window (1280 x 1024 = 5 : 4)
const MAP_W = 24.0;
const MAP_H = 19.2;

function placeToWorld(place) {
  return geoToWorld(place.lat, place.lng, MAP_W, MAP_H);
}

// Elevated 3D parabolic rail/ferry arc strictly between true GPS coordinates
function buildRouteCurve(route) {
  const fromPlace = PLACES.find((p) => p.name === route.cities[0]);
  const toPlace = PLACES.find((p) => p.name === route.cities[1]);
  const p0 = placeToWorld(fromPlace);
  const p2 = placeToWorld(toPlace);

  const a = new THREE.Vector3(p0.wx, 0.16, p0.wz);
  const b = new THREE.Vector3(p2.wx, 0.16, p2.wz);
  const dist = a.distanceTo(b);
  const mid = a.clone().lerp(b, 0.5);
  mid.y += Math.min(2.1, 0.42 + dist * 0.16);

  return new THREE.QuadraticBezierCurve3(a, mid, b);
}

function getDefaultCamera(viewportWidth) {
  const isCompact = viewportWidth < 680;
  return {
    azimuth: 0.0,
    polar: isCompact ? 0.72 : 0.78,
    distance: isCompact ? 22.5 : 16.5,
    targetX: 0.2,
    targetY: 0.12,
    targetZ: 0.45,
  };
}

/**
 * Real-Geography 3D Central Europe Interactive Atlas:
 * - Real Web Mercator CartoDB map tiles (5x4 @2x) draped 1:1 onto an architectural 3D map slab
 * - Sub-pixel GPS-aligned beacons for all 8 real trip destinations (incl. Wachau Valley)
 * - Elevated glowing 3D rail/ferry arcs + guided tour comet + 60fps 3D-projected labels
 */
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
  const apiRef = useRef(null);
  const initialCityMountRef = useRef(true);
  const [hoveredCity, setHoveredCity] = useState(null);

  const propsRef = useRef({ selectedCity, onSelectCity, tourState, reducedMotion, onWebGLFallback });
  propsRef.current = { selectedCity, onSelectCity, tourState, reducedMotion, onWebGLFallback };
  const lastHoverRef = useRef(null);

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
      propsRef.current.onWebGLFallback?.();
      return undefined;
    }

    const width = mount.clientWidth || 960;
    const height = mount.clientHeight || 540;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#0b201b', 0.009);
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.5, 140);

    // Subtle museum lighting
    scene.add(new THREE.AmbientLight('#ffffff', 0.95));
    const sun = new THREE.DirectionalLight('#fff2d1', 0.55);
    sun.position.set(10, 22, 12);
    scene.add(sun);

    // 1. Architectural 3D Map Table Slab + Real Draped Central Europe Map Texture
    const mapTexHandle = createCentralEuropeMapTexture(renderer);

    const mapPlaneGeo = new THREE.PlaneGeometry(MAP_W, MAP_H);
    mapPlaneGeo.rotateX(-Math.PI / 2);
    const mapPlaneMat = new THREE.MeshBasicMaterial({
      map: mapTexHandle.texture,
    });
    const mapPlane = new THREE.Mesh(mapPlaneGeo, mapPlaneMat);
    mapPlane.position.y = 0.05;
    scene.add(mapPlane);

    // Architectural dark-emerald plinth underneath map slab for true 3D table depth
    const plinthGeo = new THREE.BoxGeometry(MAP_W + 0.35, 0.24, MAP_H + 0.35);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#0e2822',
      roughness: 0.72,
      metalness: 0.25,
    });
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -0.16;
    scene.add(plinth);

    // Champagne gold rim frame around the 3D map table
    const rimPts = [
      new THREE.Vector3(-MAP_W / 2, 0.07, -MAP_H / 2),
      new THREE.Vector3(MAP_W / 2, 0.07, -MAP_H / 2),
      new THREE.Vector3(MAP_W / 2, 0.07, MAP_H / 2),
      new THREE.Vector3(-MAP_W / 2, 0.07, MAP_H / 2),
      new THREE.Vector3(-MAP_W / 2, 0.07, -MAP_H / 2),
    ];
    const rimGeo = new THREE.BufferGeometry().setFromPoints(rimPts);
    const rimMat = new THREE.LineBasicMaterial({
      color: '#e9d6a5',
      transparent: true,
      opacity: 0.5,
    });
    scene.add(new THREE.Line(rimGeo, rimMat));

    // 2. Elevated 3D Parabolic Route Arcs
    const routeMeshes = [];
    const routeCurves = [];
    const routeGroup = new THREE.Group();

    ROUTE_PATHS.forEach((route) => {
      const curve = buildRouteCurve(route);
      routeCurves.push(curve);

      const tubeGeo = new THREE.TubeGeometry(curve, 52, route.branch ? 0.048 : 0.068, 10, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: route.branch ? '#c45724' : '#0f3d32',
        emissive: route.branch ? '#6e2a0c' : '#08201a',
        emissiveIntensity: 0.32,
        roughness: 0.28,
        metalness: 0.2,
        transparent: true,
        opacity: route.branch ? 0.92 : 0.96,
      });
      const mesh = new THREE.Mesh(tubeGeo, tubeMat);
      routeGroup.add(mesh);
      routeMeshes.push({ mesh, geo: tubeGeo, mat: tubeMat, route });
    });
    scene.add(routeGroup);

    // Active guided-tour glowing trail & express comet
    const activeTrailMat = new THREE.MeshBasicMaterial({
      color: '#e86826',
      transparent: true,
      opacity: 0.98,
    });
    let activeTrailMesh = null;

    const travelerGroup = new THREE.Group();
    const travelerCoreGeo = new THREE.SphereGeometry(0.18, 20, 20);
    const travelerCoreMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const travelerHaloGeo = new THREE.SphereGeometry(0.35, 20, 20);
    const travelerHaloMat = new THREE.MeshBasicMaterial({
      color: '#e5924a',
      transparent: true,
      opacity: 0.48,
    });
    travelerGroup.add(
      new THREE.Mesh(travelerCoreGeo, travelerCoreMat),
      new THREE.Mesh(travelerHaloGeo, travelerHaloMat)
    );
    travelerGroup.visible = false;
    scene.add(travelerGroup);

    // 3. GPS-Exact Interactive 3D City Beacons (All 8 Real Destinations)
    const pinGroup = new THREE.Group();
    const hitTargets = [];
    const beaconMap = new Map();

    const sphereGeo = new THREE.SphereGeometry(0.16, 20, 20);
    const ringGeo = new THREE.RingGeometry(0.24, 0.34, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const pulseGeo = new THREE.RingGeometry(0.22, 0.29, 32);
    pulseGeo.rotateX(-Math.PI / 2);
    const stemGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.48, 8);
    const hitGeo = new THREE.SphereGeometry(0.55, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    PLACES.forEach((place) => {
      const { wx, wz } = placeToWorld(place);
      const group = new THREE.Group();
      group.position.set(wx, 0.08, wz);

      const isDayTrip = place.type === 'daytrip';
      const stemMat = new THREE.MeshBasicMaterial({
        color: isDayTrip ? '#c45724' : '#102e28',
        transparent: true,
        opacity: 0.95,
      });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.24;

      const nodeMat = new THREE.MeshStandardMaterial({
        color: isDayTrip ? '#c85d28' : '#102e28',
        emissive: isDayTrip ? '#7d300d' : '#0b221d',
        emissiveIntensity: 0.45,
        roughness: 0.22,
        metalness: 0.2,
      });
      const node = new THREE.Mesh(sphereGeo, nodeMat);
      node.position.y = 0.5;

      const ringMat = new THREE.MeshBasicMaterial({
        color: isDayTrip ? '#c85d28' : '#102e28',
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.04;

      const pulseMat = new THREE.MeshBasicMaterial({
        color: '#c85d28',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      pulse.position.y = 0.06;

      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.position.y = 0.44;
      hit.userData.cityName = place.name;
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
        worldPos: new THREE.Vector3(wx, 0.72, wz),
      });
    });
    scene.add(pinGroup);

    // 4. Camera Orbit Controls & Smooth GSAP Fly-To
    const camState = getDefaultCamera(width);
    const clampCamera = () => {
      camState.polar = Math.max(0.28, Math.min(1.18, camState.polar));
      camState.distance = Math.max(7.2, Math.min(28, camState.distance));
    };

    const syncCamera = () => {
      clampCamera();
      const sinP = Math.sin(camState.polar);
      camera.position.set(
        camState.targetX + camState.distance * sinP * Math.sin(camState.azimuth),
        camState.targetY + camState.distance * Math.cos(camState.polar),
        camState.targetZ + camState.distance * sinP * Math.cos(camState.azimuth)
      );
      camera.lookAt(camState.targetX, camState.targetY, camState.targetZ);
    };
    syncCamera();

    const focusCity = (cityName) => {
      const b = beaconMap.get(cityName);
      if (!b) return;
      const isCompact = (mount.clientWidth || 960) < 680;
      const goal = {
        targetX: b.worldPos.x * 0.65,
        targetY: 0.14,
        targetZ: b.worldPos.z * 0.65,
        distance: isCompact ? 15.5 : 11.4,
        polar: 0.72,
      };
      if (propsRef.current.reducedMotion) {
        Object.assign(camState, goal);
        return;
      }
      gsap.to(camState, { ...goal, duration: 0.85, ease: 'power3.out', overwrite: true });
    };

    const resetView = () => {
      const def = getDefaultCamera(mount.clientWidth || 960);
      if (propsRef.current.reducedMotion) {
        Object.assign(camState, def);
        return;
      }
      gsap.to(camState, { ...def, duration: 0.8, ease: 'power3.out', overwrite: true });
    };

    const zoom = (delta) => {
      const target = Math.max(7.2, Math.min(28, camState.distance + delta));
      if (propsRef.current.reducedMotion) {
        camState.distance = target;
        return;
      }
      gsap.to(camState, { distance: target, duration: 0.35, ease: 'power2.out' });
    };

    apiRef.current = { focusCity, resetView, zoom };

    // Pointer interaction (orbit + click-to-select beacon)
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;

    const dom = renderer.domElement;
    const onPointerDown = (e) => {
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      if (dragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 4) moved = true;
        camState.azimuth -= dx * 0.0055;
        camState.polar -= dy * 0.0045;
        startX = e.clientX;
        startY = e.clientY;
        return;
      }
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        const hitName = hits[0]?.object?.userData?.cityName || null;
        if (lastHoverRef.current !== hitName) {
          lastHoverRef.current = hitName;
          setHoveredCity(hitName);
        }
        dom.style.cursor = hitName ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e) => {
      if (dragging && !moved) {
        const rect = dom.getBoundingClientRect();
        ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        const hitName = hits[0]?.object?.userData?.cityName;
        if (hitName) propsRef.current.onSelectCity?.(hitName);
      }
      dragging = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      camState.distance = Math.max(7.2, Math.min(28, camState.distance + e.deltaY * 0.012));
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(() => {
      const nw = mount.clientWidth || 960;
      const nh = mount.clientHeight || 540;
      if (Math.abs(nw - renderer.domElement.clientWidth) < 2 && Math.abs(nh - renderer.domElement.clientHeight) < 2) {
        return;
      }
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObserver.observe(mount);

    const projVec = new THREE.Vector3();
    const clock = new THREE.Clock();
    let rafId = 0;
    let lastTrailKey = '';

    const animate = () => {
      const t = clock.getElapsedTime();
      const { selectedCity: activeCity, tourState: tour } = propsRef.current;

      syncCamera();

      // Animate city beacons
      beaconMap.forEach((b, name) => {
        const isSel = name === activeCity;
        const s = isSel ? 1.42 : 1.0;
        b.node.scale.set(s, s, s);
        b.nodeMat.emissiveIntensity = isSel ? 1.05 : 0.45;
        if (isSel) {
          const phase = (t * 0.95) % 1;
          const ps = 1 + phase * 1.9;
          b.pulse.scale.set(ps, ps, ps);
          b.pulseMat.opacity = (1 - phase) * 0.82;
        } else {
          b.pulseMat.opacity = 0;
        }
      });

      // Animate guided tour active trail & express comet (only rebuild geometry when quantized step changes)
      const nextTrailKey =
        tour?.playing && tour.segment !== null && routeCurves[tour.segment]
          ? `${tour.segment}-${tour.back ? 1 : 0}-${Math.round(tour.progress * 60)}`
          : '';

      if (nextTrailKey !== lastTrailKey) {
        if (activeTrailMesh) {
          scene.remove(activeTrailMesh);
          activeTrailMesh.geometry.dispose();
          activeTrailMesh = null;
        }
        lastTrailKey = nextTrailKey;
        if (nextTrailKey) {
          const curve = routeCurves[tour.segment];
          const sampleCount = 24;
          const trailPts = [];
          for (let i = 0; i <= sampleCount; i += 1) {
            const frac = (i / sampleCount) * tour.progress;
            const tu = tour.back ? 1 - frac : frac;
            trailPts.push(curve.getPointAt(Math.max(0, Math.min(1, tu))));
          }
          if (trailPts.length >= 2) {
            const subCurve = new THREE.CatmullRomCurve3(trailPts);
            activeTrailMesh = new THREE.Mesh(
              new THREE.TubeGeometry(subCurve, 32, 0.085, 8, false),
              activeTrailMat
            );
            scene.add(activeTrailMesh);
          }
        }
      }

      if (tour?.playing && tour.segment !== null && routeCurves[tour.segment]) {
        const curve = routeCurves[tour.segment];
        const u = tour.back ? 1 - tour.progress : tour.progress;
        const pos = curve.getPointAt(Math.max(0, Math.min(1, u)));
        travelerGroup.position.copy(pos);
        travelerGroup.visible = true;
      } else {
        travelerGroup.visible = false;
      }

      // Project 8 city pills to crisp integer-snapped 2D screen coordinates
      const w = mount.clientWidth || 960;
      const h = mount.clientHeight || 540;
      beaconMap.forEach((b, name) => {
        const el = labelRefs.current[name];
        if (!el) return;
        projVec.copy(b.worldPos).project(camera);
        if (projVec.z < 1) {
          const off = b.place.labelOffset || [0, -20];
          const sx = Math.round((projVec.x * 0.5 + 0.5) * w + off[0]);
          const sy = Math.round((-projVec.y * 0.5 + 0.5) * h + off[1]);
          el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
          el.style.opacity = '1';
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

      mapTexHandle.dispose();
      mapPlaneGeo.dispose();
      mapPlaneMat.dispose();
      plinthGeo.dispose();
      plinthMat.dispose();
      rimGeo.dispose();
      rimMat.dispose();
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
  }, []);

  useEffect(() => {
    if (initialCityMountRef.current) {
      initialCityMountRef.current = false;
      return;
    }
    if (!apiRef.current || tourState?.playing) return;
    apiRef.current.focusCity(selectedCity);
  }, [selectedCity, tourState?.playing]);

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
        aria-label="中歐四國真實地理 3D 互動路線地圖，可拖曳旋轉並點選城市地標"
      />

      {/* Projected Interactive City Pills (All 8 Destinations) */}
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
          onClick={() => apiRef.current?.zoom(-2.8)}
          aria-label="放大地圖"
        >
          +
        </button>
        <button
          type="button"
          className="atlas-zoom-btn"
          onClick={() => apiRef.current?.zoom(2.8)}
          aria-label="縮小地圖"
        >
          −
        </button>
      </div>
    </div>
  );
}
