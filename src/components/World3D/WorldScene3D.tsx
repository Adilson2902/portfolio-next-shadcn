"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { World3DPreset } from "./webglCapabilities";

const CHAPTER_LIGHT_COLORS = [
  new THREE.Color("#8b5cf6"),
  new THREE.Color("#22d3ee"),
  new THREE.Color("#ec4899"),
  new THREE.Color("#10b981"),
  new THREE.Color("#a855f7"),
];

const FOG_ARGS: [string, number, number] = ["#070312", 8.5, 29];
const WIREFRAME_GEO_ARGS: [number, number] = [1.82, 1];
const CORE_GEO_ARGS: [number, number] = [1.02, 0];
const SAT_ONE_GEO_ARGS: [number, number, number] = [0.075, 16, 16];
const SAT_TWO_GEO_ARGS: [number, number, number] = [0.065, 16, 16];
const SHARD_GEO_ARGS: [number, number] = [1, 0];

interface CorridorShard {
  x: number;
  y: number;
  z: number;
  scale: number;
  speed: number;
  phase: number;
}

function createStarPositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const t = (i + 0.5) / count;
    const hashA = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
    const hashB = Math.abs(Math.sin((i + 1) * 78.233) * 24634.6345) % 1;
    const radius = 3.2 + hashA * 5.8;
    const y = (1 - 2 * t) * 7.8 + (hashB - 0.5) * 1.4 - 2.2;
    const radialScale = Math.sqrt(Math.max(0.18, 1 - Math.pow(1 - 2 * t, 2)));
    const theta = goldenAngle * i + hashB * 0.9;

    positions[i * 3] = Math.cos(theta) * radius * radialScale;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * radius * radialScale - 2.6;
  }

  return positions;
}

function createCorridorShards(count: number): CorridorShard[] {
  const shards: CorridorShard[] = [];
  for (let i = 0; i < count; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const hashA = Math.abs(Math.sin((i + 3) * 19.317) * 18432.17) % 1;
    const hashB = Math.abs(Math.sin((i + 7) * 41.113) * 9512.73) % 1;
    shards.push({
      x: side * (2.6 + hashA * 3.1),
      y: 2.8 - (i / Math.max(1, count - 1)) * 13.5,
      z: -1.6 - hashB * 6.5,
      scale: 0.14 + hashA * 0.24,
      speed: 0.45 + hashB * 0.75,
      phase: i * 0.72,
    });
  }
  return shards;
}

function setSceneEnvironment(
  scene: THREE.Scene,
  texture: THREE.Texture | null,
): THREE.Texture | null {
  const previous = scene.environment;
  scene.environment = texture;
  return previous;
}

function WebGLContextMonitor({
  onContextLost,
  onContextRestored,
}: {
  onContextLost?: () => void;
  onContextRestored?: () => void;
}) {
  const { gl } = useThree();

  useEffect(() => {
    const dom = gl.domElement;
    if (!dom) return;

    const handleLost = (event: Event) => {
      event.preventDefault();
      onContextLost?.();
    };
    const handleRestored = () => {
      onContextRestored?.();
    };

    dom.addEventListener("webglcontextlost", handleLost);
    dom.addEventListener("webglcontextrestored", handleRestored);
    return () => {
      dom.removeEventListener("webglcontextlost", handleLost);
      dom.removeEventListener("webglcontextrestored", handleRestored);
    };
  }, [gl, onContextLost, onContextRestored]);

  return null;
}

function ProceduralStudioEnv() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const bgGrad = ctx.createLinearGradient(0, 0, 256, 128);
    bgGrad.addColorStop(0, "#0b041a");
    bgGrad.addColorStop(0.35, "#2e1065");
    bgGrad.addColorStop(0.68, "#083344");
    bgGrad.addColorStop(1, "#1e1b4b");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 256, 128);

    const softGlow = (x: number, y: number, r: number, color: string) => {
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    softGlow(58, 34, 48, "rgba(167, 139, 250, 0.92)");
    softGlow(196, 40, 44, "rgba(34, 211, 238, 0.85)");
    softGlow(132, 92, 52, "rgba(236, 72, 153, 0.72)");

    const equirectTexture = new THREE.CanvasTexture(canvas);
    equirectTexture.mapping = THREE.EquirectangularReflectionMapping;
    equirectTexture.colorSpace = THREE.SRGBColorSpace;

    const pmremGenerator = new THREE.PMREMGenerator(gl);
    pmremGenerator.compileEquirectangularShader();
    const envTarget = pmremGenerator.fromEquirectangular(equirectTexture);

    const previousEnv = setSceneEnvironment(scene, envTarget.texture);

    return () => {
      setSceneEnvironment(scene, previousEnv);
      envTarget.dispose();
      equirectTexture.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return null;
}

function WorldRigAndMonuments({
  compact,
  preset,
}: {
  compact: boolean;
  preset: World3DPreset;
}) {
  const monumentRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const satOneRef = useRef<THREE.Mesh>(null);
  const satTwoRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.InstancedMesh>(null);
  const gridRef = useRef<THREE.GridHelper>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  // Cached scroll state updated via passive scroll/resize listeners — zero layout reads inside useFrame.
  const scrollProgressRef = useRef(0);
  const maxScrollRef = useRef(1);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    const updateScroll = () => {
      scrollProgressRef.current = THREE.MathUtils.clamp(
        window.scrollY / maxScrollRef.current,
        0,
        1,
      );
    };

    const updateMetrics = () => {
      maxScrollRef.current = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      updateScroll();
    };

    updateMetrics();

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateMetrics);
      ro.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateMetrics);
      ro?.disconnect();
    };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const starPositions = useMemo(
    () => createStarPositions(compact ? 65 : 180),
    [compact],
  );
  const starAttrArgs = useMemo<[Float32Array, number]>(
    () => [starPositions, 3],
    [starPositions],
  );
  const shards = useMemo(
    () => createCorridorShards(compact ? 12 : 30),
    [compact],
  );
  const instancedArgs = useMemo<[undefined, undefined, number]>(
    () => [undefined, undefined, shards.length],
    [shards.length],
  );
  const torusSegments = compact ? 48 : 88;
  const ringOneArgs = useMemo<[number, number, number, number]>(
    () => [2.24, 0.022, 12, torusSegments],
    [torusSegments],
  );
  const ringTwoArgs = useMemo<[number, number, number, number]>(
    () => [2.58, 0.018, 12, torusSegments],
    [torusSegments],
  );
  const gridArgs = useMemo<[number, number, string, string]>(
    () => [
      42,
      28,
      preset === "cyber" ? "#22d3ee" : "#8b5cf6",
      preset === "cyber" ? "#1e3a8a" : "#2e1065",
    ],
    [preset],
  );

  // Mobile softens monument presence slightly so text remains crisp while keeping desktop vivid.
  const intensityScale = compact ? 0.68 : 1;
  const gridOpacity =
    (preset === "cyber" ? 0.42 : preset === "zen" ? 0.12 : 0.24) *
    (compact ? 0.65 : 1);
  const wireframeOpacity =
    (preset === "cyber" ? 0.44 : preset === "zen" ? 0.16 : 0.28) *
    (compact ? 0.65 : 1);
  const monumentBaseZ = compact ? -1.45 : -0.6;
  const monumentScale = compact ? 0.78 : 1;

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const materials = Array.isArray(grid.material)
      ? grid.material
      : [grid.material];
    for (const mat of materials) {
      mat.transparent = true;
      mat.opacity = gridOpacity;
      mat.needsUpdate = true;
    }
  }, [gridOpacity, gridArgs]);

  const speedMultiplier =
    preset === "cyber" ? 1.35 : preset === "zen" ? 0.58 : 1;

  useFrame((state, delta) => {
    if (
      typeof document !== "undefined" &&
      document.visibilityState === "hidden"
    ) {
      return;
    }

    const rawDt = Math.min(delta, 0.05);
    const dt = rawDt * speedMultiplier;
    const t = state.clock.getElapsedTime();
    const px = compact ? 0 : THREE.MathUtils.clamp(state.pointer.x, -1, 1);
    const py = compact ? 0 : THREE.MathUtils.clamp(state.pointer.y, -1, 1);
    const scrollProgress = scrollProgressRef.current;

    // Camera choreography along a smooth 3D S-curve (frame-rate independent damping)
    const targetCamX = Math.sin(scrollProgress * Math.PI * 2) * 0.95 + px * 0.34;
    const targetCamY = -scrollProgress * 5.2 + py * 0.22;
    const targetCamZ = 7.1 - scrollProgress * 3.8;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetCamX,
      3.1,
      rawDt,
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetCamY,
      3.1,
      rawDt,
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      targetCamZ,
      3.1,
      rawDt,
    );
    state.camera.lookAt(
      targetCamX * 0.25,
      targetCamY - 0.15,
      -2.2 - scrollProgress * 2.5,
    );

    // Shift key & rim lights smoothly along scroll chapters
    const colorFloat = scrollProgress * (CHAPTER_LIGHT_COLORS.length - 1);
    const colorIndex = Math.min(
      CHAPTER_LIGHT_COLORS.length - 2,
      Math.floor(colorFloat),
    );
    const colorAlpha = colorFloat - colorIndex;
    if (keyLightRef.current) {
      keyLightRef.current.color
        .copy(CHAPTER_LIGHT_COLORS[colorIndex])
        .lerp(CHAPTER_LIGHT_COLORS[colorIndex + 1], colorAlpha);
      keyLightRef.current.position.y = 3 - scrollProgress * 5.2;
    }
    if (rimLightRef.current) {
      rimLightRef.current.position.y = -2 - scrollProgress * 4.8;
    }

    // Hero crystal monument
    const baseMonumentX = state.viewport.width > 8.5 ? 1.55 : 0;
    if (monumentRef.current) {
      monumentRef.current.position.x = THREE.MathUtils.damp(
        monumentRef.current.position.x,
        baseMonumentX + px * 0.3,
        3.7,
        rawDt,
      );
      monumentRef.current.position.y = THREE.MathUtils.damp(
        monumentRef.current.position.y,
        (compact ? -0.35 : 0.15) + Math.sin(t * 0.85) * 0.2 + py * 0.18,
        3.7,
        rawDt,
      );
      monumentRef.current.rotation.y = THREE.MathUtils.damp(
        monumentRef.current.rotation.y,
        px * 0.5 + scrollProgress * Math.PI * 0.75,
        3.1,
        rawDt,
      );
      monumentRef.current.rotation.x = THREE.MathUtils.damp(
        monumentRef.current.rotation.x,
        -py * 0.3 + Math.cos(t * 0.22) * 0.1,
        3.1,
        rawDt,
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.32;
      coreRef.current.rotation.z += dt * 0.18;
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y += dt * 0.18;
      wireframeRef.current.rotation.x += dt * 0.09;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.28;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y -= dt * 0.24;
    }

    if (satOneRef.current) {
      const a = t * 0.85 * speedMultiplier;
      satOneRef.current.position.set(
        Math.cos(a) * 2.24,
        Math.sin(a) * 0.92,
        Math.sin(a) * 1.98,
      );
    }

    if (satTwoRef.current) {
      const b = -t * 0.68 * speedMultiplier + 1.8;
      satTwoRef.current.position.set(
        Math.cos(b) * 2.58,
        Math.sin(b) * 1.28,
        Math.cos(b * 0.6) * 1.95,
      );
    }

    // Depth-corridor instanced polyhedra
    if (shardsRef.current) {
      for (let i = 0; i < shards.length; i += 1) {
        const shard = shards[i];
        dummy.position.set(
          shard.x + Math.sin(t * 0.35 + shard.phase) * 0.18,
          shard.y + Math.cos(t * 0.48 * shard.speed + shard.phase) * 0.24,
          shard.z,
        );
        dummy.rotation.set(
          t * 0.32 * shard.speed + shard.phase,
          t * 0.44 * shard.speed + shard.phase,
          shard.phase * 0.5,
        );
        dummy.scale.setScalar(shard.scale);
        dummy.updateMatrix();
        shardsRef.current.setMatrixAt(i, dummy.matrix);
      }
      shardsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (gridRef.current) {
      gridRef.current.position.z = -3.5 + ((scrollProgress * 6) % 1.5);
      gridRef.current.position.y = -3.9 - scrollProgress * 3.4;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.025 * speedMultiplier + px * 0.07;
      pointsRef.current.rotation.x = py * 0.04;
    }
  });

  return (
    <>
      <fog attach="fog" args={FOG_ARGS} />
      <ProceduralStudioEnv />

      <ambientLight intensity={0.48 * intensityScale} />
      <pointLight
        ref={keyLightRef}
        position={[4.5, 3, 4]}
        intensity={46 * intensityScale}
        distance={24}
        color="#8b5cf6"
      />
      <pointLight
        ref={rimLightRef}
        position={[-4.5, -2, 3]}
        intensity={36 * intensityScale}
        distance={24}
        color="#06b6d4"
      />
      <pointLight
        position={[1.5, 4, -3]}
        intensity={32 * intensityScale}
        distance={22}
        color="#ec4899"
      />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={starAttrArgs} />
        </bufferGeometry>
        <pointsMaterial
          color={preset === "cyber" ? "#67e8f9" : "#c4b5fd"}
          size={compact ? 0.052 : 0.048}
          transparent
          opacity={(preset === "zen" ? 0.48 : 0.76) * (compact ? 0.72 : 1)}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <group
        ref={monumentRef}
        position={[compact ? 0 : 1.55, compact ? -0.35 : 0.15, monumentBaseZ]}
        scale={monumentScale}
      >
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={WIREFRAME_GEO_ARGS} />
          <meshBasicMaterial
            color={preset === "cyber" ? "#22d3ee" : "#a78bfa"}
            wireframe
            transparent
            opacity={wireframeOpacity}
          />
        </mesh>

        <mesh ref={coreRef}>
          <icosahedronGeometry args={CORE_GEO_ARGS} />
          <meshPhysicalMaterial
            color="#8b5cf6"
            metalness={0.78}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.12}
            iridescence={0.85}
            emissive="#5b21b6"
            emissiveIntensity={0.42 * intensityScale}
            flatShading
          />
        </mesh>

        <mesh ref={ringOneRef} rotation={[Math.PI / 3.1, 0.45, 0]}>
          <torusGeometry args={ringOneArgs} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={0.78 * intensityScale}
            metalness={0.7}
            roughness={0.18}
            transparent
            opacity={compact ? 0.56 : 0.86}
          />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.3, -0.48, 0.58]}>
          <torusGeometry args={ringTwoArgs} />
          <meshStandardMaterial
            color="#ec4899"
            emissive="#db2777"
            emissiveIntensity={0.72 * intensityScale}
            metalness={0.7}
            roughness={0.18}
            transparent
            opacity={compact ? 0.52 : 0.8}
          />
        </mesh>

        <mesh ref={satOneRef}>
          <sphereGeometry args={SAT_ONE_GEO_ARGS} />
          <meshStandardMaterial
            color="#67e8f9"
            emissive="#22d3ee"
            emissiveIntensity={1.2 * intensityScale}
          />
        </mesh>

        <mesh ref={satTwoRef}>
          <sphereGeometry args={SAT_TWO_GEO_ARGS} />
          <meshStandardMaterial
            color="#f472b6"
            emissive="#ec4899"
            emissiveIntensity={1.2 * intensityScale}
          />
        </mesh>
      </group>

      <instancedMesh ref={shardsRef} args={instancedArgs}>
        <octahedronGeometry args={SHARD_GEO_ARGS} />
        <meshStandardMaterial
          color="#a78bfa"
          metalness={0.68}
          roughness={0.22}
          emissive="#4c1d95"
          emissiveIntensity={0.35 * intensityScale}
          flatShading
        />
      </instancedMesh>

      <gridHelper
        ref={gridRef}
        args={gridArgs}
        position={[0, -3.9, -3.5]}
      />
    </>
  );
}

export function WorldScene3D({
  compact,
  preset,
  onContextLost,
  onContextRestored,
}: {
  compact: boolean;
  preset: World3DPreset;
  onContextLost?: () => void;
  onContextRestored?: () => void;
}) {
  const eventSource =
    !compact && typeof document !== "undefined"
      ? document.documentElement
      : undefined;

  return (
    <Canvas
      camera={{ position: [0, 0, 7.1], fov: 44 }}
      dpr={compact ? [1, 1.25] : [1, 1.6]}
      gl={{
        antialias: !compact,
        alpha: true,
        powerPreference: compact ? "low-power" : "high-performance",
      }}
      eventSource={eventSource}
      eventPrefix="client"
      style={{ width: "100%", height: "100%" }}
    >
      <WebGLContextMonitor
        onContextLost={onContextLost}
        onContextRestored={onContextRestored}
      />
      <WorldRigAndMonuments compact={compact} preset={preset} />
    </Canvas>
  );
}

export default WorldScene3D;
