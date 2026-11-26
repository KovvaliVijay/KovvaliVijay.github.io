"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 800;

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const siz = new Float32Array(PARTICLE_COUNT);

    const palette = [
      new THREE.Color("#2CEAA3"), // mark
      new THREE.Color("#7CFEF0"), // teal
      new THREE.Color("#28965A"), // mark-dim
    ];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Spread across a wide area
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;

      const color = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;

      siz[i] = Math.random() * 3 + 0.5;
    }

    return [pos, col, siz];
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current) return;

    // Smooth mouse follow for parallax
    mouseRef.current.x += (pointer.x * viewport.width * 0.15 - mouseRef.current.x) * 0.02;
    mouseRef.current.y += (pointer.y * viewport.height * 0.15 - mouseRef.current.y) * 0.02;

    meshRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.05) * 0.1 + mouseRef.current.x * 0.02;
    meshRef.current.rotation.x = Math.cos(clock.elapsedTime * 0.03) * 0.05 + mouseRef.current.y * 0.02;

    // Subtle drift
    const posAttr = meshRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3 + 1] += Math.sin(clock.elapsedTime * 0.3 + i * 0.1) * 0.001;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />

      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GradientMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    if (!meshRef.current) return;
    const material = meshRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uMouse.value.set(pointer.x * 0.5, pointer.y * 0.5);
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor1: { value: new THREE.Color("#2CEAA3") },
      uColor2: { value: new THREE.Color("#7CFEF0") },
      uColor3: { value: new THREE.Color("#28965A") },
      uBg: { value: new THREE.Color("#0D1C15") },
    }),
    []
  );

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;
    uniform vec3 uBg;
    varying vec2 vUv;

    float noise(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
    }

    void main() {
      vec2 uv = vUv;
      float t = uTime * 0.08;

      float n1 = sin(uv.x * 3.0 + t) * cos(uv.y * 2.0 - t * 0.5) * 0.5 + 0.5;
      float n2 = cos(uv.x * 2.5 - t * 0.7 + uMouse.x) * sin(uv.y * 3.5 + t * 0.3 + uMouse.y) * 0.5 + 0.5;
      float n3 = sin((uv.x + uv.y) * 2.0 + t * 0.4) * 0.5 + 0.5;

      vec3 color = mix(uBg, uColor1, n1 * 0.15);
      color = mix(color, uColor2, n2 * 0.1);
      color = mix(color, uColor3, n3 * 0.12);

      // Subtle vignette
      float vignette = 1.0 - length(uv - 0.5) * 0.8;
      color *= vignette;

      gl_FragColor = vec4(color, 0.4);
    }
  `;

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <planeGeometry args={[30, 20, 1, 1]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export function WebGLBackground() {
  return (
    <div
      className="absolute inset-0 z-0"
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "low-power",
        }}
        style={{ pointerEvents: "auto" }}
      >
        <GradientMesh />
        <Particles />
      </Canvas>
    </div>
  );
}
