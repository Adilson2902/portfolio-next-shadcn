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
      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, gridOffsets.length]}
      >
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

export function ProjectSculpture3D({
  previewType,
  accent,
  xray,
  exploded,
  autoOrbit,
  zoom,
  targetRotRef,
  isDraggingRef,
}: ProjectSculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const explodeProgressRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    explodeProgressRef.current = THREE.MathUtils.lerp(
      explodeProgressRef.current,
      exploded ? 1 : 0,
      0.09,
    );

    if (autoOrbit && !isDraggingRef.current) {
      targetRotRef.current.y += dt * 0.42;
    }

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotRef.current.y,
        0.12,
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotRef.current.x,
        0.12,
      );
      const nextScale = THREE.MathUtils.lerp(rootRef.current.scale.x, zoom, 0.12);
      rootRef.current.scale.setScalar(nextScale);
    }
  });

  return (
    <>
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
        {previewType === "hub" ? (
          <HubSculpture
            accent={accent}
            xray={xray}
            explodeRef={explodeProgressRef}
          />
        ) : previewType === "design-system" ? (
          <DesignSystemSculpture
            accent={accent}
            xray={xray}
            explodeRef={explodeProgressRef}
          />
        ) : previewType === "realtime" ? (
          <RealtimeSculpture
            accent={accent}
            xray={xray}
            explodeRef={explodeProgressRef}
          />
        ) : previewType === "dashboard" ? (
          <DashboardSculpture
            accent={accent}
            xray={xray}
            explodeRef={explodeProgressRef}
          />
        ) : previewType === "marketplace" ? (
          <MarketplaceSculpture
            accent={accent}
            xray={xray}
            explodeRef={explodeProgressRef}
          />
        ) : previewType === "booking" ? (
          <BookingSculpture
            accent={accent}
            xray={xray}
            explodeRef={explodeProgressRef}
          />
        ) : (
          <EventSculpture
            accent={accent}
            xray={xray}
            explodeRef={explodeProgressRef}
          />
        )}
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
