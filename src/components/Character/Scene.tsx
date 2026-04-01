import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import { handleMouseMove, handleTouchEnd, handleHeadRotation, handleTouchMove } from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();
  const [, setChar] = useState<THREE.Object3D | null>(null);

  useEffect(() => {
    if (!canvasDiv.current) return;
    
    // Guard: Prevent double-appending if already initialized
    if (canvasDiv.current.querySelector("canvas")) {
      console.warn("Scene logic attempted to run, but canvas already exists. Skipping initialization.");
      return;
    }

    const rect = canvasDiv.current.getBoundingClientRect();
    const container = { width: rect.width, height: rect.height };
    const scene = sceneRef.current;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setSize(container.width, container.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    canvasDiv.current.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, container.width / container.height, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let headBone: THREE.Object3D | null = null;
    let screenLight: any = null;
    let mixer: THREE.AnimationMixer | null = null;
    let charObj: THREE.Object3D | null = null;

    // Track visibility — pause rendering when offscreen
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => { isVisible = entry.isIntersecting; },
      { threshold: 0 }
    );
    visibilityObserver.observe(canvasDiv.current);

    const light = setLighting(scene);
    const progress = setProgress((value) => setLoading(value));
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    const onResize = () => { if (charObj) handleResize(renderer, camera, canvasDiv, charObj); };

    loadCharacter().then((gltf) => {
      if (!gltf) return;
      
      // Purge: Before adding a new model, remove any old 'Scene' children
      // to prevent overlapping bots from double-mounts
      scene.children.forEach((child) => {
        if (child.type === "Group" || child.name.includes("character")) {
          scene.remove(child);
        }
      });

      const animations = setAnimations(gltf);
      if (hoverDivRef.current) animations.hover(gltf, hoverDivRef.current);
      mixer = animations.mixer;
      charObj = gltf.scene;
      setChar(charObj);
      scene.add(charObj);
      
      headBone = charObj.getObjectByName("spine006") || null;
      screenLight = charObj.getObjectByName("screenlight") || null;
      progress.loaded().then(() => {
        setTimeout(() => { light.turnOnLights(); animations.startIntro(); }, 2500);
      });
      window.addEventListener("resize", onResize);
    });

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };
    const onMouseMove = (e: MouseEvent) => handleMouseMove(e, (x, y) => { mouse = { x, y }; });
    let debounce: ReturnType<typeof setTimeout> | undefined;
    const onTouchStart = (e: TouchEvent) => {
      const el = e.target as HTMLElement;
      debounce = setTimeout(() => {
        el?.addEventListener("touchmove", (ev: TouchEvent) => handleTouchMove(ev, (x, y) => { mouse = { x, y }; }));
      }, 200);
    };
    const onTouchEnd = () => handleTouchEnd((x, y, ix, iy) => { mouse = { x, y }; interpolation = { x: ix, y: iy }; });

    document.addEventListener("mousemove", onMouseMove);
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchstart", onTouchStart);
      landingDiv.addEventListener("touchend", onTouchEnd);
    }

    let lastTime = 0;
    let rafId: number;
    const animate = (time: number) => {
      rafId = requestAnimationFrame(animate);

      // Skip rendering when scrolled offscreen
      if (!isVisible) {
        lastTime = time;
        return;
      }

      const elapsed = time - lastTime;
      if (elapsed < 16) return;
      const dt = Math.min(elapsed / 1000, 0.05);
      lastTime = time;
      if (headBone) { handleHeadRotation(headBone, mouse.x, mouse.y, interpolation.x, interpolation.y, THREE.MathUtils.lerp); light.setPointLight(screenLight); }
      if (mixer) mixer.update(dt * 0.8);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(debounce);
      visibilityObserver.disconnect();
      scene.clear();
      renderer.dispose();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      if (landingDiv) { landingDiv.removeEventListener("touchstart", onTouchStart); landingDiv.removeEventListener("touchend", onTouchEnd); }
      if (canvasDiv.current?.contains(renderer.domElement)) canvasDiv.current.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="character-hover" ref={hoverDivRef}></div>
      </div>
    </div>
  );
};
export default Scene;
