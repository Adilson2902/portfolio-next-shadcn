"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ProjectPreviewType } from "@/lib/portfolio";

export interface SculptureRotationState {
  x: number;
  y: number;
}

export interface ProjectSculptureProps {
  previewType: ProjectPreviewType;
  accent: string;
  xray: boolean;
  exploded: boolean;
  autoOrbit: boolean;
  zoom: number;
  targetRotRef: MutableRefObject<SculptureRotationState>;
  isDraggingRef: MutableRefObject<boolean>;
  onContextLost?: () => void;
  onContextRestored?: () => void;
}

function StudioContextMonitor({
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

function setStudioEnvironment(
  scene: THREE.Scene,
  texture: THREE.Texture | null,
): THREE.Texture | null {
  const prev = scene.environment;
  scene.environment = texture;
  return prev;
}

function StudioEnvironment({ accent }: { accent: string }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 256, 128);
    grad.addColorStop(0, "#090414");
    grad.addColorStop(0.5, "#1f1242");
    grad.addColorStop(1, "#0b1a2e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    const glow = (x: number, y: number, r: number, color: string) => {
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    glow(64, 34, 48, accent);
    glow(192, 42, 46, "rgba(56, 189, 248, 0.9)");
    glow(128, 96, 48, "rgba(255, 255, 255, 0.45)");

    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const target = pmrem.fromEquirectangular(tex);
    const prev = setStudioEnvironment(scene, target.texture);

    return () => {
      setStudioEnvironment(scene, prev);
      target.dispose();
      tex.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, accent]);

  return null;
}

function HubSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const phoneRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const gridOffsets = useMemo(() => {
    const items: Array<[number, number, number]> = [];
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          items.push([x, y, z]);
        }
      }
    }
    return items;
  }, []);

  const instancedArgs = useMemo<[undefined, undefined, number]>(
    () => [undefined, undefined, gridOffsets.length],
    [gridOffsets.length],
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;

    if (instancedRef.current) {
      const spacing = 0.46 + ex * 0.44;
      for (let i = 0; i < gridOffsets.length; i += 1) {
        const [gx, gy, gz] = gridOffsets[i];
        const isCenter = gx === 0 && gy === 0 && gz === 0;
        dummy.position.set(
          gx * spacing,
          gy * spacing + Math.sin(t * 1.4 + i * 0.3) * 0.03,
          gz * spacing,
        );
        dummy.rotation.set(t * 0.35 + i * 0.1, t * 0.5 + i * 0.15, 0);
        dummy.scale.setScalar(isCenter ? 0.001 : 0.24 - ex * 0.02);
        dummy.updateMatrix();
        instancedRef.current.setMatrixAt(i, dummy.matrix);
      }
      instancedRef.current.instanceMatrix.needsUpdate = true;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.7;
      coreRef.current.rotation.x = t * 0.4;
      coreRef.current.scale.setScalar(0.45 + ex * 0.16);
    }

    if (phoneRef.current) {
      const angle = t * 0.65;
      const orbitR = 1.48 + ex * 0.45;
      phoneRef.current.position.set(
        Math.cos(angle) * orbitR,
        Math.sin(t * 1.2) * 0.16,
        Math.sin(angle) * orbitR,
      );
      phoneRef.current.rotation.y = -angle + Math.PI / 2;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.3;
    }
  });

  return (
    <group>
      <instancedMesh ref={instancedRef} args={instancedArgs}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial
          color={accent}
          metalness={0.55}
          roughness={0.22}
          clearcoat={0.9}
          emissive={accent}
          emissiveIntensity={0.28}
          wireframe={xray}
        />
      </instancedMesh>

      <mesh ref={coreRef}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          emissive="#06b6d4"
          emissiveIntensity={0.85}
          metalness={0.8}
          roughness={0.14}
          wireframe={xray}
        />
      </mesh>

      <group ref={phoneRef}>
        <mesh>
          <boxGeometry args={[0.36, 0.68, 0.05]} />
          <meshStandardMaterial
            color="#1e1b4b"
            metalness={0.8}
            roughness={0.2}
            wireframe={xray}
          />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[0.3, 0.58]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.8}
            wireframe={xray}
          />
        </mesh>
      </group>

      <mesh ref={ringRef} rotation={[Math.PI / 2.3, 0.25, 0]}>
        <torusGeometry args={[1.62, 0.02, 12, 72]} />
        <meshStandardMaterial
          color="#c4b5fd"
          emissive={accent}
          emissiveIntensity={0.65}
          wireframe={xray}
        />
      </mesh>
    </group>
  );
}

function DesignSystemSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const layer0Ref = useRef<THREE.Mesh>(null);
  const layer1Ref = useRef<THREE.Mesh>(null);
  const layer2Ref = useRef<THREE.Mesh>(null);
  const layer3Ref = useRef<THREE.Mesh>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const orbsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;
    const spread = 0.28 + ex * 0.42;

    if (layer0Ref.current) layer0Ref.current.position.z = -1.5 * spread;
    if (layer1Ref.current) layer1Ref.current.position.z = -0.5 * spread;
    if (layer2Ref.current) layer2Ref.current.position.z = 0.5 * spread;
    if (layer3Ref.current) layer3Ref.current.position.z = 1.5 * spread;

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.4;
      knotRef.current.rotation.y = t * 0.55;
      knotRef.current.position.z = 0.55 + ex * 0.55;
    }

    if (orbsRef.current) {
      orbsRef.current.rotation.y = t * 0.7;
      orbsRef.current.rotation.z = Math.sin(t * 0.5) * 0.25;
    }
  });

  return (
    <group>
      {[
        { ref: layer0Ref, color: "#4c1d95", opacity: 0.42 },
        { ref: layer1Ref, color: accent, opacity: 0.5 },
        { ref: layer2Ref, color: "#06b6d4", opacity: 0.45 },
        { ref: layer3Ref, color: "#ec4899", opacity: 0.38 },
      ].map((layer, idx) => (
        <mesh key={idx} ref={layer.ref} rotation={[0.08 * idx, -0.1, 0]}>
          <boxGeometry args={[1.68 - idx * 0.14, 1.15 - idx * 0.08, 0.045]} />
          <meshPhysicalMaterial
            color={layer.color}
            metalness={0.35}
            roughness={0.18}
            transparent
            opacity={xray ? 0.9 : layer.opacity}
            clearcoat={1}
            wireframe={xray}
          />
        </mesh>
      ))}

      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.38, 0.11, 96, 16]} />
        <meshPhysicalMaterial
          color="#d8b4fe"
          metalness={0.85}
          roughness={0.14}
          iridescence={1}
          emissive={accent}
          emissiveIntensity={0.4}
          wireframe={xray}
        />
      </mesh>

      <group ref={orbsRef}>
        {[
          { pos: [1.35, 0.35, 0] as [number, number, number], color: accent },
          {
            pos: [-1.25, -0.25, 0.4] as [number, number, number],
            color: "#22d3ee",
          },
          {
            pos: [0.1, 0.95, -0.8] as [number, number, number],
            color: "#ec4899",
          },
        ].map((orb, idx) => (
          <mesh key={idx} position={orb.pos}>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial
              color={orb.color}
              emissive={orb.color}
              emissiveIntensity={0.95}
              metalness={0.5}
              roughness={0.15}
              wireframe={xray}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function RealtimeSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const leftNodeRef = useRef<THREE.Mesh>(null);
  const rightNodeRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const packetsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;
    const sep = 0.72 + ex * 0.58;

    if (leftNodeRef.current) {
      leftNodeRef.current.position.set(-sep, Math.sin(t * 1.3) * 0.14, 0);
      leftNodeRef.current.rotation.y = t * 0.9;
      leftNodeRef.current.rotation.x = t * 0.5;
    }
    if (rightNodeRef.current) {
      rightNodeRef.current.position.set(sep, -Math.sin(t * 1.3) * 0.14, 0);
      rightNodeRef.current.rotation.y = -t * 0.9;
      rightNodeRef.current.rotation.z = t * 0.5;
    }

    const pulseA = 1 + ((t * 0.6) % 1) * 0.35;
    const pulseB = 1 + (((t * 0.6 + 0.33) % 1) * 0.35);
    const pulseC = 1 + (((t * 0.6 + 0.66) % 1) * 0.35);

    if (ringARef.current) ringARef.current.scale.setScalar(pulseA);
    if (ringBRef.current) ringBRef.current.scale.setScalar(pulseB);
    if (ringCRef.current) ringCRef.current.scale.setScalar(pulseC);

    if (packetsRef.current) {
      packetsRef.current.rotation.z = t * 0.95;
      packetsRef.current.rotation.y = Math.sin(t * 0.4) * 0.4;
    }
  });

  return (
    <group>
      <mesh ref={leftNodeRef}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.6}
          metalness={0.75}
          roughness={0.16}
          clearcoat={1}
          wireframe={xray}
        />
      </mesh>

      <mesh ref={rightNodeRef}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial
          color="#a855f7"
          emissive="#8b5cf6"
          emissiveIntensity={0.6}
          metalness={0.75}
          roughness={0.16}
          clearcoat={1}
          wireframe={xray}
        />
      </mesh>

      {[
        { ref: ringARef, rot: [0, Math.PI / 2, 0] as [number, number, number] },
        { ref: ringBRef, rot: [0.3, Math.PI / 2, 0] as [number, number, number] },
        {
          ref: ringCRef,
          rot: [-0.3, Math.PI / 2, 0] as [number, number, number],
        },
      ].map((ring, idx) => (
        <mesh key={idx} ref={ring.ref} rotation={ring.rot}>
          <torusGeometry args={[0.62, 0.018, 12, 48]} />
          <meshStandardMaterial
            color="#f9a8d4"
            emissive={accent}
            emissiveIntensity={0.85}
            wireframe={xray}
          />
        </mesh>
      ))}

      <group ref={packetsRef}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.15, Math.sin(angle) * 0.55, 0]}
            >
              <sphereGeometry args={[0.065, 16, 16]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#06b6d4"
                emissiveIntensity={1.1}
                wireframe={xray}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function DashboardSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const deckRef = useRef<THREE.Mesh>(null);
  const barsRef = useRef<THREE.Group>(null);
  const kpiRef = useRef<THREE.Group>(null);

  const barHeights = [0.46, 0.78, 0.62, 1.08, 0.86, 1.18];

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;

    if (deckRef.current) {
      deckRef.current.position.y = -0.35 - ex * 0.25;
    }

    if (barsRef.current) {
      barsRef.current.position.y = -0.22 + ex * 0.18;
      barsRef.current.children.forEach((child, idx) => {
        const pulse = 1 + Math.sin(t * 1.8 + idx * 0.55) * 0.14;
        child.scale.y = pulse;
      });
    }

    if (kpiRef.current) {
      kpiRef.current.position.y = 0.72 + ex * 0.55;
      kpiRef.current.position.z = 0.28 + ex * 0.38;
    }
  });

  return (
    <group rotation={[0.16, 0, 0]}>
      <mesh ref={deckRef} position={[0, -0.35, 0]}>
        <boxGeometry args={[2.35, 0.08, 1.38]} />
        <meshPhysicalMaterial
          color="#131630"
          metalness={0.65}
          roughness={0.22}
          clearcoat={0.8}
          wireframe={xray}
        />
      </mesh>

      <group ref={barsRef} position={[0, -0.22, 0.12]}>
        {barHeights.map((height, idx) => (
          <mesh key={idx} position={[-0.78 + idx * 0.31, height / 2, 0]}>
            <boxGeometry args={[0.19, height, 0.22]} />
            <meshStandardMaterial
              color={idx === 5 || idx === 3 ? accent : "#38bdf8"}
              emissive={idx === 5 || idx === 3 ? accent : "#0284c7"}
              emissiveIntensity={idx === 5 ? 0.8 : 0.4}
              metalness={0.6}
              roughness={0.2}
              wireframe={xray}
            />
          </mesh>
        ))}
      </group>

      <group ref={kpiRef} position={[0, 0.72, 0.28]}>
        {[-0.68, 0, 0.68].map((xPos, idx) => (
          <mesh key={idx} position={[xPos, 0, 0]}>
            <boxGeometry args={[0.56, 0.32, 0.06]} />
            <meshPhysicalMaterial
              color={idx === 1 ? accent : "#1e293b"}
              emissive={idx === 1 ? accent : "#0ea5e9"}
              emissiveIntensity={idx === 1 ? 0.65 : 0.25}
              metalness={0.5}
              roughness={0.2}
              transparent
              opacity={0.9}
              wireframe={xray}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function MarketplaceSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const cabinRef = useRef<THREE.Mesh>(null);
  const wheelsRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;

    if (cabinRef.current) {
      cabinRef.current.position.y = 0.28 + ex * 0.48;
    }
    if (wheelsRef.current) {
      wheelsRef.current.children.forEach((wheel, idx) => {
        const signZ = idx % 2 === 0 ? 1 : -1;
        wheel.position.z = signZ * (0.52 + ex * 0.38);
      });
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.45;
    }
  });

  const wheelPositions: Array<[number, number, number]> = [
    [-0.72, -0.26, 0.52],
    [-0.72, -0.26, -0.52],
    [0.72, -0.26, 0.52],
    [0.72, -0.26, -0.52],
  ];

  return (
    <group>
      {/* Lower aerodynamic chassis */}
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[2.15, 0.36, 0.96]} />
        <meshPhysicalMaterial
          color={accent}
          metalness={0.78}
          roughness={0.16}
          clearcoat={1}
          emissive={accent}
          emissiveIntensity={0.22}
          wireframe={xray}
        />
      </mesh>

      {/* Glass cabin canopy */}
      <mesh ref={cabinRef} position={[-0.08, 0.28, 0]}>
        <boxGeometry args={[1.18, 0.34, 0.78]} />
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.9}
          roughness={0.08}
          clearcoat={1}
          iridescence={0.75}
          wireframe={xray}
        />
      </mesh>

      {/* Headlight & taillight lightbars */}
      <mesh position={[1.08, -0.02, 0]}>
        <boxGeometry args={[0.04, 0.08, 0.82]} />
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#22d3ee"
          emissiveIntensity={1.2}
          wireframe={xray}
        />
      </mesh>
      <mesh position={[-1.08, -0.02, 0]}>
        <boxGeometry args={[0.04, 0.08, 0.82]} />
        <meshStandardMaterial
          color="#fb7185"
          emissive="#f43f5e"
          emissiveIntensity={1.1}
          wireframe={xray}
        />
      </mesh>

      {/* Wheels */}
      <group ref={wheelsRef}>
        {wheelPositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <torusGeometry args={[0.2, 0.075, 14, 28]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.85}
              roughness={0.22}
              wireframe={xray}
            />
          </mesh>
        ))}
      </group>

      {/* Showroom turntable ring */}
      <mesh
        ref={haloRef}
        position={[0, -0.48, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[1.46, 0.024, 12, 64]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.85}
          wireframe={xray}
        />
      </mesh>
    </group>
  );
}

function BookingSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const boardRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const tiles = useMemo(() => {
    const coords: Array<{ x: number; y: number; active: boolean }> = [];
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const idx = row * 4 + col;
        coords.push({
          x: -0.78 + col * 0.52,
          y: 0.45 - row * 0.45,
          active: idx === 2 || idx === 5 || idx === 9,
        });
      }
    }
    return coords;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;

    if (boardRef.current) {
      boardRef.current.children.forEach((child, idx) => {
        const tile = tiles[idx];
        if (!tile) return;
        const baseZ = tile.active ? 0.16 + ex * 0.45 : 0.02;
        child.position.z =
          baseZ + (tile.active ? Math.sin(t * 2 + idx) * 0.05 : 0);
      });
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.4;
      ringRef.current.rotation.x = 0.5 + Math.sin(t * 0.7) * 0.15;
    }
  });

  return (
    <group>
      <mesh position={[0, 0, -0.14]}>
        <boxGeometry args={[2.3, 1.56, 0.1]} />
        <meshPhysicalMaterial
          color="#1e1338"
          metalness={0.5}
          roughness={0.25}
          wireframe={xray}
        />
      </mesh>

      <group ref={boardRef}>
        {tiles.map((tile, idx) => (
          <mesh key={idx} position={[tile.x, tile.y, 0.04]}>
            <boxGeometry
              args={[0.4, 0.34, tile.active ? 0.24 : 0.08]}
            />
            <meshPhysicalMaterial
              color={tile.active ? accent : "#3b2d63"}
              emissive={tile.active ? accent : "#1e1b4b"}
              emissiveIntensity={tile.active ? 0.7 : 0.2}
              metalness={0.55}
              roughness={0.2}
              wireframe={xray}
            />
          </mesh>
        ))}
      </group>

      <mesh ref={ringRef}>
        <torusGeometry args={[1.48, 0.02, 12, 64]} />
        <meshStandardMaterial
          color="#f9a8d4"
          emissive={accent}
          emissiveIntensity={0.8}
          wireframe={xray}
        />
      </mesh>
    </group>
  );
}

function EventSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const ringLeftRef = useRef<THREE.Mesh>(null);
  const ringRightRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;
    const offset = 0.32 + ex * 0.48;

    if (ringLeftRef.current) {
      ringLeftRef.current.position.x = -offset;
      ringLeftRef.current.rotation.y = t * 0.55;
      ringLeftRef.current.rotation.x = 0.42;
    }
    if (ringRightRef.current) {
      ringRightRef.current.position.x = offset;
      ringRightRef.current.rotation.y = -t * 0.55;
      ringRightRef.current.rotation.x = -0.42;
    }
    if (crystalRef.current) {
      crystalRef.current.position.y = 0.72 + ex * 0.42 + Math.sin(t * 1.4) * 0.08;
      crystalRef.current.rotation.y = t * 0.8;
    }
  });

  return (
    <group>
      <mesh ref={ringLeftRef}>
        <torusGeometry args={[0.62, 0.085, 20, 64]} />
        <meshPhysicalMaterial
          color={accent}
          metalness={0.92}
          roughness={0.12}
          clearcoat={1}
          emissive="#b45309"
          emissiveIntensity={0.35}
          wireframe={xray}
        />
      </mesh>

      <mesh ref={ringRightRef}>
        <torusGeometry args={[0.62, 0.085, 20, 64]} />
        <meshPhysicalMaterial
          color="#fde68a"
          metalness={0.92}
          roughness={0.12}
          clearcoat={1}
          emissive={accent}
          emissiveIntensity={0.35}
          wireframe={xray}
        />
      </mesh>

      <mesh ref={crystalRef} position={[0, 0.72, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshPhysicalMaterial
          color="#fef3c7"
          emissive={accent}
          emissiveIntensity={0.9}
          metalness={0.7}
          roughness={0.1}
          wireframe={xray}
        />
      </mesh>

      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[1.05, 1.25, 0.14, 32]} />
        <meshStandardMaterial
          color="#291d0e"
          metalness={0.6}
          roughness={0.28}
          wireframe={xray}
        />
      </mesh>
    </group>
  );
}

function IdeSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const columnsRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const mainBranchRef = useRef<THREE.Mesh>(null);
  const prBranchRef = useRef<THREE.Mesh>(null);
  const commitsRef = useRef<THREE.Group>(null);
  const activeCardRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;

    if (columnsRef.current) {
      const colSpread = 0.78 + ex * 0.42;
      columnsRef.current.children.forEach((col, idx) => {
        const lane = idx - 1;
        const targetX = lane * colSpread;
        const targetZ = (idx === 1 ? 0.14 : -0.06) + (lane === 0 ? ex * 0.28 : -ex * 0.14);
        const targetY = Math.sin(t * 1.35 + idx * 0.9) * 0.05;
        col.position.x = THREE.MathUtils.damp(col.position.x, targetX, 7.5, dt);
        col.position.y = THREE.MathUtils.damp(col.position.y, targetY, 7.5, dt);
        col.position.z = THREE.MathUtils.damp(col.position.z, targetZ, 7.5, dt);
        col.rotation.y = THREE.MathUtils.damp(
          col.rotation.y,
          -lane * (0.16 + ex * 0.12),
          7.5,
          dt,
        );
      });
    }

    if (activeCardRef.current) {
      activeCardRef.current.position.z = THREE.MathUtils.damp(
        activeCardRef.current.position.z,
        0.11 + ex * 0.28 + Math.sin(t * 2.4) * 0.025,
        8,
        dt,
      );
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.6) * 0.08 + ex * 0.14;
      coreRef.current.scale.setScalar(
        THREE.MathUtils.damp(coreRef.current.scale.x, pulse, 8, dt),
      );
      coreRef.current.position.y = THREE.MathUtils.damp(
        coreRef.current.position.y,
        0.72 + ex * 0.42,
        7.5,
        dt,
      );
      coreRef.current.rotation.y = t * 0.95;
      coreRef.current.rotation.x = t * 0.55;
    }

    if (mainBranchRef.current) {
      mainBranchRef.current.rotation.z = t * 0.45;
      const ringScale = 1 + ex * 0.18;
      mainBranchRef.current.scale.setScalar(
        THREE.MathUtils.damp(mainBranchRef.current.scale.x, ringScale, 7, dt),
      );
    }

    if (prBranchRef.current) {
      prBranchRef.current.rotation.z = -t * 0.6;
      const prScale = 1 + ex * 0.24;
      prBranchRef.current.scale.setScalar(
        THREE.MathUtils.damp(prBranchRef.current.scale.x, prScale, 7, dt),
      );
    }

    if (commitsRef.current) {
      commitsRef.current.rotation.y = t * 0.72;
      commitsRef.current.rotation.x = 0.42;
      const orbitScale = 1 + ex * 0.22;
      commitsRef.current.scale.setScalar(
        THREE.MathUtils.damp(commitsRef.current.scale.x, orbitScale, 7, dt),
      );
    }
  });

  const lanes = [
    {
      frameColor: "#1e1b4b",
      cardColors: ["#6366f1", "#475569", "#818cf8"],
    },
    {
      frameColor: "#162044",
      cardColors: [accent, "#fb923c", "#38bdf8"],
    },
    {
      frameColor: "#12263a",
      cardColors: ["#34d399", "#22d3ee", "#a855f7"],
    },
  ];

  return (
    <group>
      {/* 3D Floating Kanban Board Panels */}
      <group ref={columnsRef}>
        {lanes.map((lane, colIdx) => (
          <group key={colIdx} position={[(colIdx - 1) * 0.78, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.62, 1.18, 0.06]} />
              <meshPhysicalMaterial
                color={lane.frameColor}
                metalness={0.55}
                roughness={0.2}
                clearcoat={0.9}
                transparent
                opacity={xray ? 0.9 : 0.78}
                wireframe={xray}
              />
            </mesh>
            {lane.cardColors.map((cardColor, cardIdx) => {
              const isHeroCard = colIdx === 1 && cardIdx === 0;
              return (
                <mesh
                  key={cardIdx}
                  ref={isHeroCard ? activeCardRef : undefined}
                  position={[0, 0.34 - cardIdx * 0.34, isHeroCard ? 0.11 : 0.065]}
                >
                  <boxGeometry args={[0.48, 0.22, isHeroCard ? 0.08 : 0.05]} />
                  <meshPhysicalMaterial
                    color={cardColor}
                    emissive={cardColor}
                    emissiveIntensity={isHeroCard ? 0.75 : 0.38}
                    metalness={0.5}
                    roughness={0.22}
                    clearcoat={0.85}
                    wireframe={xray}
                  />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>

      {/* Pulsing Rust Core */}
      <mesh ref={coreRef} position={[0, 0.72, -0.22]}>
        <dodecahedronGeometry args={[0.28, 0]} />
        <meshPhysicalMaterial
          color="#fb923c"
          emissive="#ea580c"
          emissiveIntensity={0.95}
          metalness={0.85}
          roughness={0.14}
          clearcoat={1}
          wireframe={xray}
        />
      </mesh>

      {/* Orbital Git-Branch Tori */}
      <mesh ref={mainBranchRef} rotation={[Math.PI / 2.4, 0.22, 0]}>
        <torusGeometry args={[1.54, 0.022, 12, 72]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.85}
          wireframe={xray}
        />
      </mesh>
      <mesh ref={prBranchRef} rotation={[-Math.PI / 2.9, -0.35, 0.4]}>
        <torusGeometry args={[1.28, 0.018, 12, 64]} />
        <meshStandardMaterial
          color="#c084fc"
          emissive="#a855f7"
          emissiveIntensity={0.75}
          wireframe={xray}
        />
      </mesh>

      {/* Orbiting Commit Nodes */}
      <group ref={commitsRef}>
        {[0, 1, 2, 3].map((idx) => {
          const angle = (idx / 4) * Math.PI * 2;
          const colors = ["#fb923c", accent, "#34d399", "#a855f7"];
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 1.48, 0, Math.sin(angle) * 1.48]}
            >
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                color={colors[idx]}
                emissive={colors[idx]}
                emissiveIntensity={1.05}
                wireframe={xray}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function Game3dSculpture({
  accent,
  xray,
  explodeRef,
}: {
  accent: string;
  xray: boolean;
  explodeRef: MutableRefObject<number>;
}) {
  const platformRef = useRef<THREE.Group>(null);
  const spireRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const monolithsRef = useRef<THREE.Group>(null);
  const energyRingRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.Group>(null);

  const monolithAngles = useMemo(
    () => [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75],
    [],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const ex = explodeRef.current;

    if (platformRef.current) {
      platformRef.current.position.y = THREE.MathUtils.damp(
        platformRef.current.position.y,
        -0.46 - ex * 0.24,
        7.5,
        dt,
      );
      platformRef.current.rotation.y = t * 0.25;
    }

    if (spireRef.current) {
      spireRef.current.position.y = THREE.MathUtils.damp(
        spireRef.current.position.y,
        -0.84 - ex * 0.54,
        7.5,
        dt,
      );
      spireRef.current.rotation.y = -t * 0.5;
    }

    if (crystalRef.current) {
      const targetY = 0.26 + ex * 0.56 + Math.sin(t * 2.0) * 0.08;
      crystalRef.current.position.y = THREE.MathUtils.damp(
        crystalRef.current.position.y,
        targetY,
        8,
        dt,
      );
      crystalRef.current.rotation.y = t * 1.1;
      crystalRef.current.rotation.z = Math.sin(t * 0.9) * 0.14;
    }

    if (monolithsRef.current) {
      const radius = 1.08 + ex * 0.52;
      monolithsRef.current.children.forEach((pillar, idx) => {
        const angle = monolithAngles[idx] + t * 0.18;
        const targetX = Math.cos(angle) * radius;
        const targetZ = Math.sin(angle) * radius;
        const targetY = 0.06 + ex * 0.26 + Math.sin(t * 1.8 + idx * 1.4) * 0.1;
        pillar.position.x = THREE.MathUtils.damp(pillar.position.x, targetX, 7, dt);
        pillar.position.y = THREE.MathUtils.damp(pillar.position.y, targetY, 7, dt);
        pillar.position.z = THREE.MathUtils.damp(pillar.position.z, targetZ, 7, dt);
        pillar.rotation.y = -angle;
        pillar.rotation.z = THREE.MathUtils.damp(
          pillar.rotation.z,
          0.12 + ex * 0.24,
          7,
          dt,
        );
      });
    }

    if (energyRingRef.current) {
      energyRingRef.current.rotation.z = t * 0.85;
      energyRingRef.current.rotation.x = 1.18 + Math.sin(t * 0.7) * 0.16;
      const ringScale = 1 + ex * 0.2;
      energyRingRef.current.scale.setScalar(
        THREE.MathUtils.damp(energyRingRef.current.scale.x, ringScale, 7, dt),
      );
    }

    if (shardsRef.current) {
      shardsRef.current.rotation.y = -t * 1.05;
      shardsRef.current.position.y = THREE.MathUtils.damp(
        shardsRef.current.position.y,
        0.24 + ex * 0.34,
        7.5,
        dt,
      );
    }
  });

  return (
    <group>
      {/* Crystalline Hexagonal Arena Platform */}
      <group ref={platformRef} position={[0, -0.46, 0]}>
        <mesh>
          <cylinderGeometry args={[1.34, 1.08, 0.22, 6]} />
          <meshPhysicalMaterial
            color="#17112e"
            metalness={0.72}
            roughness={0.2}
            clearcoat={0.9}
            wireframe={xray}
          />
        </mesh>
        <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.22, 0.032, 10, 6]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={1.0}
            wireframe={xray}
          />
        </mesh>
      </group>

      {/* Inverted Energy Spire Under Platform */}
      <mesh ref={spireRef} position={[0, -0.84, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.68, 0.56, 6]} />
        <meshPhysicalMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.45}
          metalness={0.65}
          roughness={0.18}
          wireframe={xray}
        />
      </mesh>

      {/* Central Levitating Arena Crystal */}
      <mesh ref={crystalRef} position={[0, 0.26, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial
          color="#ffffff"
          emissive={accent}
          emissiveIntensity={0.9}
          metalness={0.82}
          roughness={0.1}
          clearcoat={1}
          iridescence={1}
          wireframe={xray}
        />
      </mesh>

      {/* 4 Floating Combat / World Monoliths */}
      <group ref={monolithsRef}>
        {monolithAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 1.08, 0.06, Math.sin(angle) * 1.08]}
          >
            <boxGeometry args={[0.24, 0.78 + (idx % 2) * 0.22, 0.24]} />
            <meshPhysicalMaterial
              color={idx % 2 === 0 ? accent : "#38bdf8"}
              emissive={idx % 2 === 0 ? accent : "#0284c7"}
              emissiveIntensity={0.55}
              metalness={0.7}
              roughness={0.18}
              clearcoat={0.95}
              wireframe={xray}
            />
          </mesh>
        ))}
      </group>

      {/* Orbital Energy Ring */}
      <mesh ref={energyRingRef} position={[0, 0.2, 0]}>
        <torusGeometry args={[1.56, 0.026, 12, 72]} />
        <meshStandardMaterial
          color="#fde68a"
          emissive={accent}
          emissiveIntensity={0.95}
          wireframe={xray}
        />
      </mesh>

      {/* Orbiting Energy Shards */}
      <group ref={shardsRef} position={[0, 0.24, 0]}>
        {[0, 1, 2, 3].map((idx) => {
          const angle = (idx / 4) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 1.46, Math.sin(angle) * 0.28, Math.sin(angle) * 1.46]}
            >
              <octahedronGeometry args={[0.1, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#22d3ee" : accent}
                emissive={idx % 2 === 0 ? "#06b6d4" : accent}
                emissiveIntensity={1.15}
                wireframe={xray}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function renderProjectSculpture(
  previewType: ProjectPreviewType,
  accent: string,
  xray: boolean,
  explodeRef: MutableRefObject<number>,
) {
  switch (previewType) {
    case "hub":
      return (
        <HubSculpture accent={accent} xray={xray} explodeRef={explodeRef} />
      );
    case "design-system":
      return (
        <DesignSystemSculpture
          accent={accent}
          xray={xray}
          explodeRef={explodeRef}
        />
      );
    case "realtime":
      return (
        <RealtimeSculpture
          accent={accent}
          xray={xray}
          explodeRef={explodeRef}
        />
      );
    case "ide":
      return (
        <IdeSculpture accent={accent} xray={xray} explodeRef={explodeRef} />
      );
    case "game3d":
      return (
        <Game3dSculpture accent={accent} xray={xray} explodeRef={explodeRef} />
      );
    case "dashboard":
      return (
        <DashboardSculpture
          accent={accent}
          xray={xray}
          explodeRef={explodeRef}
        />
      );
    case "marketplace":
      return (
        <MarketplaceSculpture
          accent={accent}
          xray={xray}
          explodeRef={explodeRef}
        />
      );
    case "booking":
      return (
        <BookingSculpture
          accent={accent}
          xray={xray}
          explodeRef={explodeRef}
        />
      );
    case "event":
      return (
        <EventSculpture accent={accent} xray={xray} explodeRef={explodeRef} />
      );
  }
}

export function ProjectSculpture3D({
  previewType,
  accent,
  xray,
  exploded,
  autoOrbit,
  zoom,
  targetRotRef,
  isDraggingRef,
  onContextLost,
  onContextRestored,
}: ProjectSculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const explodeProgressRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    explodeProgressRef.current = THREE.MathUtils.damp(
      explodeProgressRef.current,
      exploded ? 1 : 0,
      5.6,
      dt,
    );

    if (autoOrbit && !isDraggingRef.current) {
      targetRotRef.current.y += dt * 0.42;
    }

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotRef.current.y,
        7.6,
        dt,
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotRef.current.x,
        7.6,
        dt,
      );
      const nextScale = THREE.MathUtils.damp(
        rootRef.current.scale.x,
        zoom,
        7.6,
        dt,
      );
      rootRef.current.scale.setScalar(nextScale);
    }
  });

  return (
    <>
      <StudioContextMonitor
        onContextLost={onContextLost}
        onContextRestored={onContextRestored}
      />
      <StudioEnvironment accent={accent} />
      <ambientLight intensity={0.55} />
      <pointLight position={[3.5, 3, 4]} intensity={42} distance={18} color={accent} />
      <pointLight
        position={[-3.5, -2, 3]}
        intensity={28}
        distance={16}
        color="#22d3ee"
      />
      <pointLight
        position={[0, 4, -3]}
        intensity={24}
        distance={16}
        color="#ec4899"
      />

      <group ref={rootRef} position={[0, 0.06, 0]}>
        {renderProjectSculpture(previewType, accent, xray, explodeProgressRef)}
      </group>

      {/* Shared holographic plinth */}
      <group position={[0, -1.36, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.38, 1.44, 64]} />
          <meshBasicMaterial
            color={accent}
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[1.44, 1.62, 0.08, 48]} />
          <meshStandardMaterial
            color="#100a24"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      </group>
    </>
  );
}
