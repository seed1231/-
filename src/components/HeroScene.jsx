import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Competition-grade Custom GLSL WebGL Atmosphere for the Hero:
 * - Full-screen GLSL FBM flowing alpine mist & golden-hour light refraction
 * - Real-time pointer fluid-wake distortion + click-triggered concentric shockwave ripple
 * - Sculpted 3D glowing topographic elevation ribbons reacting to mouse velocity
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
    const isCompact = window.innerWidth <= 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.4 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 12);

    // 1. Custom GLSL Full-Screen Liquid-Aurora & Click-Shockwave Layer
    const shaderUniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(width * dpr, height * dpr) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: 0 },
      uRipplePos: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleTime: { value: 10.0 },
    };

    const auroraGeo = new THREE.PlaneGeometry(34, 20, 1, 1);
    const auroraMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: shaderUniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uVelocity;
        uniform vec2 uRipplePos;
        uniform float uRippleTime;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = p * 2.03 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec2 uv = vUv;
          float t = uTime * 0.18;

          // Subtle fluid-wake pull near pointer
          vec2 toMouse = uv - uMouse;
          float mDist = length(toMouse);
          float wake = exp(-mDist * 4.8) * (0.14 + min(uVelocity * 0.65, 0.35));

          // Expanding golden shockwave on click
          float rDist = length(uv - uRipplePos);
          float waveFront = uRippleTime * 0.62;
          float ripple = exp(-abs(rDist - waveFront) * 26.0) * exp(-uRippleTime * 1.45) * 0.55;

          vec2 warpedUv = uv + normalize(toMouse + 0.0001) * wake * 0.035;
          float n1 = fbm(warpedUv * vec2(3.2, 2.2) + vec2(t, -t * 0.6));
          float n2 = fbm(warpedUv * vec2(5.4, 3.6) - vec2(t * 0.7, t * 0.4) + n1 * 1.2);

          // Golden-hour alpine light caustic bands
          float ribbon = smoothstep(0.46, 0.86, n2) * smoothstep(0.05, 0.55, uv.y) * smoothstep(1.0, 0.45, uv.y);
          vec3 colGold = vec3(0.914, 0.839, 0.647);   // #e9d6a5
          vec3 colEmerald = vec3(0.24, 0.56, 0.43);   // alpine emerald
          vec3 colCopper = vec3(0.84, 0.52, 0.28);    // warm sunset copper

          vec3 color = mix(colEmerald, colGold, clamp(n1 * 1.25, 0.0, 1.0));
          color = mix(color, colCopper, wake * 1.4);
          color += colGold * ripple * 1.35;

          float alpha = ribbon * 0.16 + wake * 0.24 + ripple * 0.45;
          gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.52));
        }
      `,
    });
    const auroraMesh = new THREE.Mesh(auroraGeo, auroraMat);
    auroraMesh.position.set(0, 0, -4.5);
    scene.add(auroraMesh);

    // 2. Floating golden-hour bokeh light motes (lighter on mobile for smooth 60fps)
    const particleCount = reducedMotion ? 45 : isCompact ? 55 : 130;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      scales[i] = 0.6 + Math.random() * 2.1;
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
        uPixelRatio: { value: dpr },
        uColor: { value: new THREE.Color('#f5e6bf') },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.38 + aPhase) * 0.5;
          pos.x += cos(uTime * 0.24 + aPhase * 1.3) * 0.36;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aScale * 18.0 * uPixelRatio * (1.0 / -mvPosition.z);
          vAlpha = 0.24 + 0.38 * (0.5 + 0.5 * sin(uTime * 0.8 + aPhase));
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

    // 3. Morphing Architectural Alpine Contour Ridges
    const ridgeGroup = new THREE.Group();
    const ridgeGeos = [];
    const ridgeMats = [];

    for (let r = 0; r < 5; r += 1) {
      const pts = [];
      const segments = 72;
      const z = -2.2 - r * 1.35;
      const yBase = -3.6 + r * 0.42;
      for (let i = 0; i <= segments; i += 1) {
        const t = i / segments;
        const x = (t - 0.5) * 32;
        const ridge =
          Math.sin(t * Math.PI * (2.6 + r * 0.55) + r * 1.7) * (0.9 - r * 0.11) +
          Math.cos(t * Math.PI * 5.2 + r) * 0.28;
        pts.push(new THREE.Vector3(x, yBase + ridge, z));
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: r === 0 ? 0xe9d6a5 : r === 1 ? 0xc89a6a : 0x8fb39c,
        transparent: true,
        opacity: r === 0 ? 0.32 : 0.16 - r * 0.02,
      });
      ridgeGeos.push(lineGeo);
      ridgeMats.push(lineMat);
      ridgeGroup.add(new THREE.Line(lineGeo, lineMat));
    }
    scene.add(ridgeGroup);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, ux: 0.5, uy: 0.5, vel: 0 };
    const onPointerMove = (e) => {
      if (reducedMotion) return;
      const nx = e.clientX / window.innerWidth;
      const ny = 1 - e.clientY / window.innerHeight;
      const dist = Math.hypot(nx - pointer.ux, ny - pointer.uy);
      pointer.vel = Math.min(1.5, pointer.vel + dist * 6.5);
      pointer.ux = nx;
      pointer.uy = ny;
      pointer.tx = (nx - 0.5) * 1.5;
      pointer.ty = (0.5 - ny) * 0.9;
    };

    const onPointerDown = (e) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (e.clientY > rect.bottom) return;
      shaderUniforms.uRipplePos.value.set(
        e.clientX / window.innerWidth,
        1 - e.clientY / Math.max(rect.height, 1)
      );
      shaderUniforms.uRippleTime.value = 0.0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      shaderUniforms.uRes.value.set(w * dpr, h * dpr);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      if (!reducedMotion) {
        shaderUniforms.uTime.value = elapsed;
        shaderUniforms.uMouse.value.lerp(new THREE.Vector2(pointer.ux, pointer.uy), 0.08);
        pointer.vel *= 0.92;
        shaderUniforms.uVelocity.value = pointer.vel;
        if (shaderUniforms.uRippleTime.value < 6.0) {
          shaderUniforms.uRippleTime.value += dt;
        }

        particleMat.uniforms.uTime.value = elapsed;
        pointer.x += (pointer.tx - pointer.x) * 0.045;
        pointer.y += (pointer.ty - pointer.y) * 0.045;
        camera.position.x = pointer.x * 1.05;
        camera.position.y = 0.8 - pointer.y * 0.65;
        camera.lookAt(0, -0.25, 0);
        ridgeGroup.position.y = Math.sin(elapsed * 0.28) * 0.1;
        ridgeGroup.rotation.z = pointer.x * 0.025;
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
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
      auroraGeo.dispose();
      auroraMat.dispose();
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
