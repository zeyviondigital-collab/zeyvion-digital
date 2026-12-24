"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function Palm({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 2.7, 10]} />
        <meshStandardMaterial color="#75543a" roughness={0.9} />
      </mesh>
      {Array.from({ length: 7 }).map((_, i) => (
        <group key={i} rotation={[0.15, (i / 7) * Math.PI * 2, -0.5]}>
          <mesh position={[0.55, 2.65, 0]} rotation={[0, 0, -0.25]} castShadow>
            <coneGeometry args={[0.22, 1.35, 7]} />
            <meshStandardMaterial color={i % 2 ? "#315d48" : "#426d50"} roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function VillaModel() {
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#9db9c4",
    metalness: 0.18,
    roughness: 0.08,
    transmission: 0.22,
    transparent: true,
    opacity: 0.72,
    thickness: 0.3,
  });
  const stone = "#d8d0c2";
  const dark = "#242b30";
  return (
    <group>
      {/* landscaped plot and arrival court */}
      <mesh receiveShadow position={[0, -0.18, 0]}>
        <boxGeometry args={[19, 0.35, 14]} />
        <meshStandardMaterial color="#9a9a83" roughness={1} />
      </mesh>
      <mesh receiveShadow position={[0, 0.015, 4.8]}>
        <boxGeometry args={[17, 0.08, 4.2]} />
        <meshStandardMaterial color="#b8b1a3" roughness={0.85} />
      </mesh>
      {/* main lower volume */}
      <mesh castShadow receiveShadow position={[-3.85, 1.25, 0]}>
        <boxGeometry args={[1.7, 2.5, 6.1]} />
        <meshStandardMaterial color={stone} roughness={0.78} />
      </mesh>
      <mesh castShadow receiveShadow position={[3.85, 1.25, 0]}>
        <boxGeometry args={[1.7, 2.5, 6.1]} />
        <meshStandardMaterial color={stone} roughness={0.78} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 1.25, -2.9]}>
        <boxGeometry args={[6.1, 2.5, 0.3]} />
        <meshStandardMaterial color={stone} roughness={0.78} />
      </mesh>
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <boxGeometry args={[6.1, 0.16, 5.8]} />
        <meshStandardMaterial color="#b9ad9b" roughness={0.8} />
      </mesh>
      {/* recessed central glazing */}
      <mesh position={[0, 1.45, 3.075]} material={glass}>
        <boxGeometry args={[5.9, 2.05, 0.06]} />
      </mesh>
      {/* dark window mullions */}
      {[-2.9, -1.45, 0, 1.45, 2.9].map((x) => (
        <mesh key={x} position={[x, 1.45, 3.12]}>
          <boxGeometry args={[0.055, 2.1, 0.08]} />
          <meshStandardMaterial color={dark} metalness={0.55} roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 0.48, 3.13]}>
        <boxGeometry args={[5.9, 0.07, 0.08]} />
        <meshStandardMaterial color="#292e31" metalness={0.5} />
      </mesh>
      {/* upper cantilevered floor */}
      <mesh castShadow receiveShadow position={[0.45, 3.35, -0.05]}>
        <boxGeometry args={[8.1, 1.8, 5.2]} />
        <meshStandardMaterial color="#c9c1b3" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0.45, 4.32, -0.05]}>
        <boxGeometry args={[8.55, 0.18, 5.55]} />
        <meshStandardMaterial color="#333a3d" roughness={0.4} metalness={0.25} />
      </mesh>
      {/* upper floor glass wall */}
      <mesh position={[0.45, 3.4, 2.59]} material={glass}>
        <boxGeometry args={[6.8, 1.45, 0.05]} />
      </mesh>
      {[-2.8, -1.1, 0.6, 2.3, 3.7].map((x) => (
        <mesh key={x} position={[x, 3.4, 2.64]}>
          <boxGeometry args={[0.055, 1.5, 0.08]} />
          <meshStandardMaterial color={dark} metalness={0.6} roughness={0.28} />
        </mesh>
      ))}
      {/* architectural side fins and entrance */}
      {[-4.45, 4.45].map((x) => (
        <mesh key={x} castShadow position={[x, 1.55, 0.1]}>
          <boxGeometry args={[0.28, 3.1, 6.25]} />
          <meshStandardMaterial color="#aaa394" roughness={0.9} />
        </mesh>
      ))}
      <mesh castShadow position={[-2.9, 1.15, 3.14]}>
        <boxGeometry args={[1.05, 2.2, 0.12]} />
        <meshStandardMaterial color="#594b3d" roughness={0.5} />
      </mesh>
      {/* floating terrace */}
      <mesh castShadow receiveShadow position={[0.6, 0.22, 4.05]}>
        <boxGeometry args={[8.2, 0.25, 2.2]} />
        <meshStandardMaterial color="#c4b9a7" roughness={0.8} />
      </mesh>
      {/* infinity pool */}
      <mesh position={[-6.9, 0.12, 1.6]}>
        <boxGeometry args={[4.7, 0.16, 5.5]} />
        <meshPhysicalMaterial color="#3d9eaa" roughness={0.12} metalness={0.18} transparent opacity={0.88} />
      </mesh>
      <mesh position={[-6.9, 0.22, 1.6]}>
        <boxGeometry args={[4.72, 0.05, 5.52]} />
        <meshPhysicalMaterial color="#73c6ce" roughness={0.12} transparent opacity={0.4} />
      </mesh>
      {/* stone walkway */}
      {[-2.6, -1.25, 0.1, 1.45].map((z) => (
        <mesh key={z} position={[5.25, 0.08, z]}>
          <boxGeometry args={[2.1, 0.12, 0.95]} />
          <meshStandardMaterial color="#d6cbbb" roughness={0.85} />
        </mesh>
      ))}
      {/* palms, planters and greenery */}
      <Palm position={[-7.4, 0, -3.5]} scale={1.15} />
      <Palm position={[7.2, 0, -3.6]} scale={0.95} />
      <Palm position={[-7.6, 0, 5]} scale={0.8} />
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[-7.1 + i * 0.72, 0.34, -5.4]} castShadow>
          <sphereGeometry args={[0.38, 12, 10]} />
          <meshStandardMaterial color={i % 2 ? "#45664c" : "#587454"} roughness={1} />
        </mesh>
      ))}
      {/* warm architectural lights */}
      {[-3.7, -1.9, 1.9, 3.7].map((x) => (
        <pointLight key={x} position={[x, 1.7, 3.7]} color="#ffd9a0" intensity={7} distance={4} />
      ))}
    </group>
  );
}

export default function VillaCanvas({ view = "arrival" }: { view?: "arrival" | "pool" | "elevated" }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.35]}
      camera={{ position: view === "pool" ? [-14, 7, 12] : view === "elevated" ? [10, 17, 13] : [13, 9, 16], fov: 36, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#101923"]} />
      <fog attach="fog" args={["#101923", 24, 55]} />
      <ambientLight intensity={0.85} />
      <directionalLight
        position={[-8, 13, 8]}
        intensity={3.2}
        color="#ffe3bd"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <Suspense fallback={null}>
        <VillaModel />
        <Environment preset="sunset" />
      </Suspense>
      <ContactShadows position={[0, 0.015, 0]} opacity={0.38} scale={24} blur={2.8} far={8} />
      <OrbitControls
        makeDefault
        target={[0, 1.5, 0]}
        minDistance={10}
        maxDistance={29}
        minPolarAngle={0.35}
        maxPolarAngle={1.48}
        enablePan={false}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
      />
    </Canvas>
  );
}
