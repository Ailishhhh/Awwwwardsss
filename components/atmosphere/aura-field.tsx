"use client";

import { Float, PointMaterial, Points } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";

function Dust() {
  const points = useMemo(() => {
    const values = new Float32Array(24);
    for (let index = 0; index < 8; index += 1) {
      values[index * 3] = THREE.MathUtils.randFloatSpread(5);
      values[index * 3 + 1] = THREE.MathUtils.randFloatSpread(7);
      values[index * 3 + 2] = THREE.MathUtils.randFloatSpread(2);
    }
    return values;
  }, []);

  return (
    <Float speed={0.18} rotationIntensity={0.04} floatIntensity={0.12}>
      <Points positions={points} stride={3} frustumCulled>
        <PointMaterial transparent color="#B8B4AC" size={0.014} sizeAttenuation depthWrite={false} opacity={0.34} />
      </Points>
    </Float>
  );
}

export default function AuraField() {
  return (
    <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 3], fov: 48 }} frameloop="demand" gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}>
      <Dust />
    </Canvas>
  );
}
