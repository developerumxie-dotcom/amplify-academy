import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { prefersReducedMotion } from '../hooks/useMotion.js';

const MODEL_URL = `${import.meta.env.BASE_URL}models/amplify_academy_hero_v5.glb`;
const BASE_CAM = { azimuth: 0, elevation: 0.07 };
const SCENE_CENTER = new THREE.Vector3(-0.02, -0.06, 0.02);

// Start fetching the GLB immediately at module load (paired with <link rel="preload"> in index.html)
// so it downloads in parallel with JS initialization instead of waiting for React mount.
let prefetchedBufferPromise = null;
function getModelBuffer() {
  if (!prefetchedBufferPromise) {
    prefetchedBufferPromise = fetch(MODEL_URL).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    });
  }
  return prefetchedBufferPromise;
}
if (typeof window !== 'undefined') {
  getModelBuffer().catch(() => {
    prefetchedBufferPromise = null;
  });
}

/** Compute camera distance so the mascot + 6-card diorama + bottom platform stay unclipped. */
function computeCameraDistance(aspect, fovDeg) {
  const halfFovRad = THREE.MathUtils.degToRad(fovDeg * 0.5);
  const tanHalf = Math.tan(halfFovRad);
  const fitHeightDist = 1.68 / (2 * tanHalf);
  const fitWidthDist = 2.16 / (2 * tanHalf * Math.max(aspect, 0.6));
  return Math.max(2.65, fitHeightDist, fitWidthDist);
}

/** Dispose scene GPU resources cleanly on unmount. */
function disposeObject3D(root) {
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        for (const val of Object.values(mat)) {
          if (val && val.isTexture) val.dispose();
        }
        mat.dispose();
      });
    }
  });
}

/**
 * Interactive Three.js stage for `amplify_academy_hero_v5.glb`.
 * Preloads the GLB immediately on page open, plays `Intro` once, and crossfades into `Loop`.
 */
export default function HeroScene3D() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const controlsRef = useRef({ replayIntro: null, resetView: null });

  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    let disposed = false;
    let rafId = 0;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFailed(true);
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    scene.environment = envTex;
    scene.environmentIntensity = 0.55;

    const fov = 35;
    const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 50);

    // Studio 3-point + lime rim lighting for the mascot mesh (cards/neons are unlit).
    const hemi = new THREE.HemisphereLight(0xf6ffe5, 0x161812, 0.95);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(2.4, 3.4, 4.0);
    const limeRim = new THREE.DirectionalLight(0xd4ff00, 0.65);
    limeRim.position.set(-2.8, 1.8, -2.5);
    const topRim = new THREE.DirectionalLight(0xeaffc2, 0.85);
    topRim.position.set(0.5, 3.2, -3.2);
    scene.add(hemi, keyLight, limeRim, topRim);

    let camDist = 2.6;
    const updateSize = () => {
      const w = wrap.clientWidth || 1;
      const h = wrap.clientHeight || 1;
      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      camDist = computeCameraDistance(aspect, fov);
      renderer.setSize(w, h, false);
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(wrap);

    // Damped camera orbit + hover parallax state.
    const targetOrbit = { ...BASE_CAM };
    const currentOrbit = { ...BASE_CAM };
    const pointerParallax = { x: 0, y: 0 };
    let dragging = false;
    let touchDecided = false;
    let dragStart = { x: 0, y: 0, az: 0, el: 0 };
    let activePointerId = null;

    const onPointerMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      pointerParallax.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerParallax.y = THREE.MathUtils.clamp(ny, -1, 1);

      if (dragging && e.pointerId === activePointerId) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        if (e.pointerType === 'touch' && !touchDecided) {
          if (Math.hypot(dx, dy) < 8) return;
          if (Math.abs(dy) > Math.abs(dx)) {
            dragging = false;
            activePointerId = null;
            return;
          }
          touchDecided = true;
        }
        targetOrbit.azimuth = THREE.MathUtils.clamp(dragStart.az - dx * 0.0055, -0.52, 0.52);
        targetOrbit.elevation = THREE.MathUtils.clamp(dragStart.el + dy * 0.004, -0.14, 0.34);
      }
    };

    const onPointerDown = (e) => {
      if (e.target.closest?.('.stage-hud')) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      touchDecided = e.pointerType !== 'touch';
      activePointerId = e.pointerId;
      dragStart = { x: e.clientX, y: e.clientY, az: targetOrbit.azimuth, el: targetOrbit.elevation };
      if (e.pointerType !== 'touch') {
        wrap.classList.add('is-dragging');
        try { wrap.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
    };

    const onPointerUp = (e) => {
      if (e.pointerId !== activePointerId) return;
      dragging = false;
      activePointerId = null;
      wrap.classList.remove('is-dragging');
    };

    const onPointerLeave = () => {
      pointerParallax.x = 0;
      pointerParallax.y = 0;
    };

    wrap.addEventListener('pointermove', onPointerMove, { passive: true });
    wrap.addEventListener('pointerdown', onPointerDown);
    wrap.addEventListener('pointerup', onPointerUp);
    wrap.addEventListener('pointercancel', onPointerUp);
    wrap.addEventListener('pointerleave', onPointerLeave);

    let modelRoot = null;
    let mixer = null;
    let introAction = null;
    let loopAction = null;
    let onMixerFinished = null;

    const startIntro = (skipLeadIn = false) => {
      if (!mixer || !loopAction) return;
      if (!introAction || prefersReducedMotion()) {
        introAction?.stop();
        loopAction.reset().setEffectiveWeight(1).play();
        if (prefersReducedMotion()) loopAction.paused = true;
        return;
      }
      loopAction.stop();
      introAction.reset();
      introAction.setEffectiveWeight(1);
      introAction.setLoop(THREE.LoopOnce, 1);
      introAction.clampWhenFinished = true;
      if (skipLeadIn) introAction.time = 0.25;
      introAction.play();
    };

    controlsRef.current.replayIntro = () => startIntro(false);
    controlsRef.current.resetView = () => {
      targetOrbit.azimuth = BASE_CAM.azimuth;
      targetOrbit.elevation = BASE_CAM.elevation;
      pointerParallax.x = 0;
      pointerParallax.y = 0;
    };

    const loader = new GLTFLoader();
    getModelBuffer()
      .then((buffer) => {
        if (disposed) return;
        loader.parse(
          buffer.slice(0),
          '',
          (gltf) => {
            if (disposed) {
              disposeObject3D(gltf.scene);
              return;
            }
            modelRoot = gltf.scene;
            modelRoot.traverse((child) => {
              if (child.isMesh) {
                child.frustumCulled = false;
                const mats = Array.isArray(child.material) ? child.material : [child.material];
                mats.forEach((m) => {
                  if (m?.map) m.map.anisotropy = maxAnisotropy;
                });
              }
            });
            scene.add(modelRoot);

            mixer = new THREE.AnimationMixer(modelRoot);
            const introClip = THREE.AnimationClip.findByName(gltf.animations, 'Intro');
            const loopClip = THREE.AnimationClip.findByName(gltf.animations, 'Loop') || gltf.animations[0];

            if (introClip) introAction = mixer.clipAction(introClip);
            if (loopClip) {
              loopAction = mixer.clipAction(loopClip);
              loopAction.setLoop(THREE.LoopRepeat, Infinity);
            }

            if (introAction && loopAction && !prefersReducedMotion()) {
              onMixerFinished = (ev) => {
                if (ev.action === introAction) {
                  loopAction.reset().setEffectiveWeight(1).play();
                  introAction.crossFadeTo(loopAction, 0.45, true);
                }
              };
              mixer.addEventListener('finished', onMixerFinished);
              startIntro(true);
            } else if (loopAction) {
              loopAction.reset().setEffectiveWeight(1).play();
              if (prefersReducedMotion()) {
                loopAction.time = 0;
                mixer.update(0);
                loopAction.paused = true;
              }
            }

            mixer.update(0);
            renderer.compile(scene, camera);
            setLoaded(true);
          },
          () => {
            if (!disposed) setFailed(true);
          }
        );
      })
      .catch(() => {
        prefetchedBufferPromise = null;
        if (!disposed) setFailed(true);
      });

    const timer = new THREE.Timer();
    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      if (mixer) mixer.update(dt);

      const hoverX = prefersReducedMotion() ? 0 : pointerParallax.x * 0.075;
      const hoverY = prefersReducedMotion() ? 0 : pointerParallax.y * 0.035;

      const desiredAz = targetOrbit.azimuth + hoverX;
      const desiredEl = targetOrbit.elevation + hoverY;
      currentOrbit.azimuth += (desiredAz - currentOrbit.azimuth) * 0.08;
      currentOrbit.elevation += (desiredEl - currentOrbit.elevation) * 0.08;

      const cosEl = Math.cos(currentOrbit.elevation);
      camera.position.set(
        SCENE_CENTER.x + camDist * Math.sin(currentOrbit.azimuth) * cosEl,
        SCENE_CENTER.y + camDist * Math.sin(currentOrbit.elevation),
        SCENE_CENTER.z + camDist * Math.cos(currentOrbit.azimuth) * cosEl
      );
      camera.lookAt(SCENE_CENTER);

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerdown', onPointerDown);
      wrap.removeEventListener('pointerup', onPointerUp);
      wrap.removeEventListener('pointercancel', onPointerUp);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      if (mixer && onMixerFinished) mixer.removeEventListener('finished', onMixerFinished);
      if (modelRoot) disposeObject3D(modelRoot);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  if (failed) {
    return (
      <div className="hero-stage-3d hero-stage-fallback" role="img" aria-label="Amplify Academy 3D Mascot Stage">
        <div className="fallback-card glass">
          <span className="eyebrow">3D Launchpad</span>
          <strong>Amplify Academy</strong>
          <p>Interactive 3D scene requires WebGL. Explore our programs below.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="hero-stage-3d"
      ref={wrapRef}
      aria-label="Interactive 3D Amplify Academy eagle mascot surrounded by six floating skill cards"
    >
      <div className="stage-aura" aria-hidden="true" />
      <canvas ref={canvasRef} className="stage-canvas" />

      {loaded && (
        <div className="stage-hud">
          <button
            type="button"
            className="hud-btn"
            aria-label="Replay intro"
            title="Replay intro"
            onClick={() => controlsRef.current.replayIntro?.()}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 6.5v11l9.5-5.5L8 6.5z" />
            </svg>
          </button>
          <button
            type="button"
            className="hud-btn"
            aria-label="Reset view"
            title="Reset view"
            onClick={() => controlsRef.current.resetView?.()}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
