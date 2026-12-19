import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Subtle WebGL atmospheric horizon for the Hero section:
 * - Golden-hour alpine light motes (custom soft bokeh shader)
 * - Subtle parallax alpine contour wave lines
 * - Zero React re-renders per frame; full disposal on unmount
 */
export function HeroScene({ reducedMotion }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 12);

    // 1. Floating golden-hour bokeh light motes
    const particleCount = reducedMotion ? 45 : 110;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      scales[i] = 0.6 + Math.random() * 1.9;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uColor: { value: new THREE.Color('#e9d6a5') },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.35 + aPhase) * 0.45;
          pos.x += cos(uTime * 0.22 + aPhase * 1.3) * 0.32;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aScale * 18.0 * uPixelRatio * (1.0 / -mvPosition.z);
          vAlpha = 0.22 + 0.35 * (0.5 + 0.5 * sin(uTime * 0.7 + aPhase));
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float glow = smoothstep(0.5, 0.05, dist);
          gl_FragColor = vec4(uColor, glow * glow * vAlpha);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. Architectural alpine contour ridges along lower horizon
    const ridgeGroup = new THREE.Group();
    const ridgeGeos = [];
    const ridgeMats = [];

    for (let r = 0; r < 4; r++) {
      const pts = [];
      const segments = 64;
      const z = -2.5 - r * 1.4;
      const yBase = -3.4 + r * 0.45;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const x = (t - 0.5) * 30;
        const ridge =
          Math.sin(t * Math.PI * (2.6 + r * 0.6) + r * 1.7) * (0.85 - r * 0.12) +
          Math.cos(t * Math.PI * 5.2 + r) * 0.28;
        pts.push(new THREE.Vector3(x, yBase + ridge, z));
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: r === 0 ? 0xe9d6a5 : 0x8fb39c,
        transparent: true,
        opacity: r === 0 ? 0.24 : 0.12 - r * 0.015,
      });
      ridgeGeos.push(lineGeo);
      ridgeMats.push(lineMat);
      ridgeGroup.add(new THREE.Line(lineGeo, lineMat));
    }
    scene.add(ridgeGroup);

    // Smooth pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      if (reducedMotion) return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 1.4;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      if (!reducedMotion) {
        particleMat.uniforms.uTime.value = elapsed;
        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;
        camera.position.x = pointer.x * 0.9;
        camera.position.y = 0.8 - pointer.y * 0.6;
        camera.lookAt(0, -0.3, 0);
        ridgeGroup.position.y = Math.sin(elapsed * 0.25) * 0.08;
      }
      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      particleGeo.dispose();
      particleMat.dispose();
      ridgeGeos.forEach((g) => g.dispose());
      ridgeMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return <div ref={containerRef} className="hero-webgl" aria-hidden="true" />;
}
