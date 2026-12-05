"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import * as THREE from "three";
import gsap from "gsap";
import { config } from "@/config";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useLoading } from "@/context/LoadingProvider";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import setAnimations from "./utils/animationUtils";
import { createParticles } from "./utils/particles";
import { handleHeadRotation, handleMouseMove } from "./utils/mouseUtils";
import "./scene.css";

function disposeModel(root: THREE.Object3D) {
  const textures = new Set<THREE.Texture>();
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.dispose();
    const materials: THREE.Material[] = Array.isArray(object.material)
      ? object.material
      : [object.material];
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) textures.add(value);
      }
      material.dispose();
    }
    if (object instanceof THREE.SkinnedMesh) object.skeleton.dispose();
  });
  textures.forEach((texture) => texture.dispose());
}

export default function Scene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const syncRef = useRef<(() => void) | null>(null);
  const { setLoading } = useLoading();
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    pausedRef.current = userPaused || reducedMotion;
    syncRef.current?.();
  }, [userPaused, reducedMotion]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const abort = new AbortController();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scene = new THREE.Scene();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.devicePixelRatio < 2,
        powerPreference: "low-power",
      });
    } catch {
      setLoading(100);
      // Initialization is asynchronous to keep effect setup free of state updates.
      Promise.resolve().then(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
      return () => abort.abort();
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);
    const camera = new THREE.PerspectiveCamera(14.5, 1, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    const lighting = setLighting(scene);
    const particles = createParticles(renderer.getPixelRatio());
    scene.add(particles.mesh);
    const assets = setCharacter();
    let animations: ReturnType<typeof setAnimations> | undefined;
    let removeHover: (() => void) | undefined;
    let character: THREE.Object3D | undefined;
    let head: THREE.Object3D | undefined;
    let screen: THREE.Object3D | undefined;
    let visible = true;
    let frame = 0;
    let previous = 0;
    let disposed = false;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let scrollContext = gsap.context(() => {});
    let mouse = { x: 0, y: 0 };
    const render = () => renderer.render(scene, camera);
    const animate = (now: number) => {
      frame = 0;
      if (disposed || !visible || document.hidden || pausedRef.current) return;
      const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 0;
      previous = now;
      animations?.mixer.update(delta);
      particles.material.uniforms.uTime.value += delta;
      if (head)
        handleHeadRotation(
          head,
          mouse.x,
          mouse.y,
          0.1,
          0.2,
          THREE.MathUtils.lerp,
        );
      lighting.setPointLight(screen);
      render();
      frame = requestAnimationFrame(animate);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      if (!disposed && visible && !document.hidden) {
        if (pausedRef.current) render();
        else frame = requestAnimationFrame(animate);
      }
    };
    syncRef.current = sync;
    const setupScroll = () => {
      scrollContext.revert();
      scrollContext = gsap.context(() => {
        if (character && !preference.matches)
          setCharTimeline(character, camera);
        if (!preference.matches) setAllTimeline();
      });
    };
    const resize = new ResizeObserver(() => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height || disposed) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      setupScroll();
      render();
    });
    resize.observe(host);
    const landing = document.getElementById("landingDiv");
    const about = document.getElementById("about");
    const intersections = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) =>
        intersections.set(entry.target, entry.isIntersecting),
      );
      visible = [...intersections.values()].some(Boolean);
      sync();
    });
    if (landing) observer.observe(landing);
    if (about) observer.observe(about);
    const skills = document.querySelector(".whatIDO");
    if (skills) observer.observe(skills);
    const move = (event: PointerEvent) => {
      if (!pausedRef.current)
        handleMouseMove(event, (x, y) => {
          mouse = { x, y };
        });
    };
    const onPreference = () => {
      setupScroll();
      sync();
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", onPreference);
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    renderer.domElement.addEventListener("webglcontextrestored", sync);
    setLoading(10);
    assets
      .loadCharacter(abort.signal)
      .then(async (gltf) => {
        if (disposed) {
          disposeModel(gltf.scene);
          return;
        }
        character = gltf.scene;
        scene.add(character);
        animations = setAnimations(gltf);
        if (hoverRef.current && !preference.matches)
          removeHover = animations.hover(gltf, hoverRef.current);
        head = character.getObjectByName("spine006");
        screen = character.getObjectByName("screenlight");
        setupScroll();
        await renderer.compileAsync(scene, camera);
        if (disposed) return;
        setLoading(100);
        introTimer = setTimeout(
          () => {
            if (disposed) return;
            lighting.turnOnLights(preference.matches);
            if (!preference.matches) animations?.startIntro();
            else animations?.mixer.update(3);
            sync();
          },
          preference.matches ? 0 : 2500,
        );
        sync();
      })
      .catch(() => {
        if (!disposed) {
          setFailed(true);
          setLoading(100);
        }
      });
    return () => {
      disposed = true;
      abort.abort();
      clearTimeout(introTimer);
      cancelAnimationFrame(frame);
      syncRef.current = null;
      resize.disconnect();
      observer.disconnect();
      removeHover?.();
      animations?.dispose();
      scrollContext.revert();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", onPreference);
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", sync);
      lighting.dispose();
      particles.dispose();
      assets.dispose();
      disposeModel(scene);
      scene.clear();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model" ref={hostRef}>
        <div className="character-rim" />
        <div className="character-hover" ref={hoverRef} />
        {failed && (
          <Image
            className="character-fallback"
            src="/images/arjun_profile.png"
            alt={config.developer.fullName}
            fill
            sizes="50vw"
          />
        )}
      </div>
      {!failed && (
        <button
          className="scene-pause"
          type="button"
          disabled={reducedMotion}
          aria-label={
            userPaused || reducedMotion
              ? "Play 3D animation"
              : "Pause 3D animation"
          }
          aria-pressed={userPaused || reducedMotion}
          onClick={() => setUserPaused((value) => !value)}
        >
          {userPaused || reducedMotion ? (
            <Play size={18} aria-hidden="true" />
          ) : (
            <Pause size={18} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
