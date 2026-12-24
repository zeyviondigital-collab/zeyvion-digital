"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

const stone = "#d6cbbb";
const darkMetal = "#202a31";

function Palm({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.13, 2.7, 12]} />
        <meshStandardMaterial color="#76563c" roughness={0.9} />
      </mesh>
      {Array.from({ length: 9 }).map((_, i) => (
        <group key={i} rotation={[0, (i / 9) * Math.PI * 2, -0.48 + (i % 3) * 0.08]}>
          <mesh position={[0.62, 2.58, 0]} rotation={[0, 0, -0.18]} castShadow>
            <coneGeometry args={[0.2, 1.55, 8]} />
            <meshStandardMaterial color={i % 2 ? "#315a45" : "#456f53"} roughness={0.88} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Shrub({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      {[[-0.22, 0.18, 0], [0.18, 0.2, 0.12], [0, 0.34, -0.12], [0.27, 0.12, -0.2]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <icosahedronGeometry args={[0.3, 1]} />
          <meshStandardMaterial color={i % 2 ? "#385b45" : "#58765b"} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function VillaModel() {
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#a9c4ca",
    metalness: 0.12,
    roughness: 0.13,
    transparent: true,
    opacity: 0.52,
    clearcoat: 0.8,
    clearcoatRoughness: 0.12,
  });
  const wall = new THREE.MeshStandardMaterial({ color: stone, roughness: 0.72 });
  const trim = new THREE.MeshStandardMaterial({ color: "#a99e8e", roughness: 0.78 });
  const metal = new THREE.MeshStandardMaterial({ color: darkMetal, metalness: 0.72, roughness: 0.28 });
  const warmGlass = new THREE.MeshStandardMaterial({
    color: "#d6b98a",
    emissive: "#a86c36",
    emissiveIntensity: 0.28,
    roughness: 0.22,
    metalness: 0.12,
  });

  return (
    <group>
      {/* Ground plane, stone arrival court and planted borders */}
      <mesh receiveShadow position={[0, -0.2, 0]}>
        <boxGeometry args={[23, 0.35, 18]} />
        <meshStandardMaterial color="#777b70" roughness={1} />
      </mesh>
      <mesh receiveShadow position={[0, 0.005, 5.7]}>
        <boxGeometry args={[18, 0.08, 5.2]} />
        <meshStandardMaterial color="#b6ad9e" roughness={0.82} />
      </mesh>
      <mesh receiveShadow position={[0, 0.055, -5.1]}>
        <boxGeometry args={[17, 0.16, 2.4]} />
        <meshStandardMaterial color="#333d39" roughness={1} />
      </mesh>

      {/* Lower level: recessed glass living pavilion and solid side wings */}
      <mesh castShadow receiveShadow position={[-3.7, 1.3, 0]}>
        <boxGeometry args={[1.35, 2.6, 6.6]} />
        <primitive object={wall} attach="material" />
      </mesh>
      <mesh castShadow receiveShadow position={[3.7, 1.3, 0]}>
        <boxGeometry args={[1.35, 2.6, 6.6]} />
        <primitive object={wall} attach="material" />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.3, -3.12]}>
        <boxGeometry args={[6.1, 2.6, 0.35]} />
        <primitive object={wall} attach="material" />
      </mesh>
      <mesh position={[0, 1.38, 3.34]} material={glass}>
        <boxGeometry args={[6.05, 2.38, 0.055]} />
      </mesh>
      <mesh position={[0, 0.18, 3.39]} material={metal}>
        <boxGeometry args={[6.1, 0.12, 0.12]} />
      </mesh>
      {[-2.85, -1.42, 0, 1.42, 2.85].map((x) => (
        <mesh key={x} position={[x, 1.38, 3.42]} material={metal}>
          <boxGeometry args={[0.055, 2.42, 0.075]} />
        </mesh>
      ))}
      <mesh position={[-2.05, 1.34, 3.45]} material={warmGlass}>
        <boxGeometry args={[1.25, 2.15, 0.025]} />
      </mesh>
      <mesh position={[2.05, 1.34, 3.45]} material={warmGlass}>
        <boxGeometry args={[1.25, 2.15, 0.025]} />
      </mesh>

      {/* Upper cantilevered suite with deep roof overhang */}
      <mesh castShadow receiveShadow position={[0.35, 3.45, -0.15]}>
        <boxGeometry args={[8.15, 1.62, 5.15]} />
        <primitive object={wall} attach="material" />
      </mesh>
      <mesh castShadow position={[0.35, 4.34, -0.15]} material={metal}>
        <boxGeometry args={[8.75, 0.16, 5.72]} />
      </mesh>
      <mesh position={[0.35, 3.48, 2.46]} material={glass}>
        <boxGeometry args={[6.95, 1.3, 0.06]} />
      </mesh>
      {[-2.9, -1.15, 0.6, 2.35, 3.62].map((x) => (
        <mesh key={x} position={[x, 3.48, 2.52]} material={metal}>
          <boxGeometry args={[0.055, 1.42, 0.08]} />
        </mesh>
      ))}
      <mesh position={[0.35, 2.78, 2.57]} material={metal}>
        <boxGeometry args={[7.05, 0.055, 0.1]} />
      </mesh>
      {/* Side glazing creates a visible corner window */}
      <mesh position={[4.48, 3.45, -0.1]} material={glass}>
        <boxGeometry args={[0.055, 1.3, 4.15]} />
      </mesh>
      {[-1.55, 0.1, 1.65].map((z) => (
        <mesh key={z} position={[4.53, 3.45, z]} material={metal}>
          <boxGeometry args={[0.08, 1.4, 0.055]} />
        </mesh>
      ))}
      {/* Slender columns, balcony edge and warm soffit */}
      {[-3.45, 3.45].map((x) => (
        <mesh key={x} castShadow position={[x, 1.42, 3.65]} material={metal}>
          <boxGeometry args={[0.12, 2.8, 0.14]} />
        </mesh>
      ))}
      <mesh position={[0.4, 2.62, 4.1]} material={metal}>
        <boxGeometry args={[7.8, 0.06, 0.06]} />
      </mesh>
      <mesh position={[0.4, 2.88, 3.95]}>
        <boxGeometry args={[7.8, 0.42, 0.08]} />
        <meshStandardMaterial color="#b69a70" emissive="#8a6338" emissiveIntensity={0.18} />
      </mesh>

      {/* Entrance portal and layered stone terrace */}
      <mesh castShadow position={[-2.9, 1.25, 3.58]}>
        <boxGeometry args={[1.05, 2.35, 0.18]} />
        <meshStandardMaterial color="#4d4034" roughness={0.48} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.4, 0.2, 4.45]}>
        <boxGeometry args={[9.2, 0.28, 2.35]} />
        <primitive object={trim} attach="material" />
      </mesh>
      <mesh castShadow receiveShadow position={[5.15, 0.1, 0.6]}>
        <boxGeometry args={[2.2, 0.16, 7.1]} />
        <primitive object={trim} attach="material" />
      </mesh>
      {/* Stepping stones with deliberate spacing */}
      {[-2.7, -1.35, 0, 1.35, 2.7].map((z) => (
        <mesh key={z} position={[5.5, 0.19, z]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 0.12, 0.82]} />
          <meshStandardMaterial color="#d6cbbb" roughness={0.78} />
        </mesh>
      ))}

      {/* Infinity pool, coping and water surface */}
      <mesh receiveShadow position={[-7.25, 0.02, 1.4]}>
        <boxGeometry args={[5.1, 0.3, 6.4]} />
        <meshStandardMaterial color="#a89d8d" roughness={0.8} />
      </mesh>
      <mesh position={[-7.25, 0.2, 1.4]}>
        <boxGeometry args={[4.82, 0.07, 6.12]} />
        <meshPhysicalMaterial color="#3c8994" roughness={0.12} metalness={0.2} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      <mesh position={[-7.25, 0.245, 1.4]}>
        <boxGeometry args={[4.7, 0.025, 5.98]} />
        <meshPhysicalMaterial color="#86cbd0" roughness={0.08} transparent opacity={0.36} />
      </mesh>

      {/* Layered planting, palms and sculptural garden */}
      <Palm position={[-9, 0, -4.4]} scale={1.05} />
      <Palm position={[8.2, 0, -4.1]} scale={0.92} />
      <Palm position={[-9.3, 0, 5.7]} scale={0.78} />
      {Array.from({ length: 10 }).map((_, i) => (
        <Shrub key={i} position={[-7.6 + i * 0.78, 0.05, -5.65]} scale={0.8 + (i % 3) * 0.12} />
      ))}
      {[-5.6, -3.9, 3.7, 5.4].map((x) => (
        <mesh key={x} position={[x, 0.38, 5.1]} castShadow>
          <cylinderGeometry args={[0.34, 0.42, 0.72, 16]} />
          <meshStandardMaterial color="#353c38" roughness={0.86} />
        </mesh>
      ))}

      {/* Warm architectural lighting */}
      {[-3.2, -1.5, 1.5, 3.2].map((x) => (
        <pointLight key={x} position={[x, 1.5, 3.8]} color="#ffd7a0" intensity={3.5} distance={4.5} />
      ))}
    </group>
  );
}

export default function VillaCanvas({ view = "arrival" }: { view?: "arrival" | "pool" | "elevated" }) {
  const cameraPosition: [number, number, number] =
    view === "pool" ? [-13, 6.8, 13] : view === "elevated" ? [8, 15, 13] : [11, 8, 15];

  return (
    <Canvas
      shadows
      dpr={[1, 1.25]}
      camera={{ position: cameraPosition, fov: 34, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#101923"]} />
      <fog attach="fog" args={["#101923", 30, 62]} />
      <ambientLight intensity={0.72} />
      <hemisphereLight args={["#d9e8f2", "#495047", 1.05]} />
      <directionalLight
        position={[-9, 15, 10]}
        intensity={2.5}
        color="#ffe5c7"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <Suspense fallback={null}>
        <VillaModel />
        <Environment preset="sunset" />
      </Suspense>
      <ContactShadows position={[0, 0.015, 0]} opacity={0.42} scale={26} blur={2.6} far={9} />
      <OrbitControls
        makeDefault
        target={[0, 1.5, 0]}
        minDistance={10}
        maxDistance={28}
        minPolarAngle={0.35}
        maxPolarAngle={1.48}
        enablePan={false}
        rotateSpeed={0.5}
        zoomSpeed={0.65}
      />
    </Canvas>
  );
}
