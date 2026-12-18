"use client";
// The always-on centerpiece: ~9,000 GPU particles that never stop moving.
// As you scroll, the cloud morphs spiral galaxy → ringed planet → wormhole tunnel,
// scroll speed spins it faster and streaks it into "warp", and the mouse tilts it.
// One draw call with a tiny custom shader, so it stays cheap even on laptops.
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scrollState, prefersReducedMotion } from "@/lib/motion";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;     // 0 = galaxy, 1 = planet, 2 = wormhole
  uniform float uWarp;      // scroll speed, stretches particles along z
  uniform float uPixelRatio;
  attribute vec3 aPlanet;
  attribute vec3 aTunnel;
  attribute float aRandom;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float m1 = smoothstep(0.0, 1.0, clamp(uMorph, 0.0, 1.0));
    float m2 = smoothstep(0.0, 1.0, clamp(uMorph - 1.0, 0.0, 1.0));
    vec3 p = mix(mix(position, aPlanet, m1), aTunnel, m2);

    // gentle breathing so it is never static
    p += normalize(p + 0.0001) * sin(uTime * 0.8 + aRandom * 6.2831) * 0.04;
    // warp streak while scrolling fast
    p.z += uWarp * (aRandom - 0.5) * 2.2;
    // tunnel flows toward the camera forever
    p.z += m2 * mod(uTime * 0.9 + aRandom * 12.0, 12.0) - m2 * 6.0;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.65 + 0.35 * sin(uTime * 2.0 + aRandom * 40.0);
    gl_PointSize = (3.0 + aRandom * 5.0) * twinkle * uPixelRatio * (16.0 / -mv.z);
    vColor = aColor;
    vAlpha = twinkle;
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor * 1.25, a * vAlpha * 0.78);
  }
`;

function buildShapes(count: number) {
  const galaxy = new Float32Array(count * 3);
  const planet = new Float32Array(count * 3);
  const tunnel = new Float32Array(count * 3);
  const random = new Float32Array(count);
  const color = new Float32Array(count * 3);
  const cyan = new THREE.Color("#22d3ee");
  const blue = new THREE.Color("#3b82f6");
  const violet = new THREE.Color("#8b5cf6");
  const pink = new THREE.Color("#ec4899");
  const c = new THREE.Color();
  const arms = 4;

  for (let i = 0; i < count; i++) {
    const r = Math.random();
    random[i] = r;

    // 1) spiral galaxy
    const radius = Math.pow(Math.random(), 1.6) * 6.5;
    const branch = ((i % arms) / arms) * Math.PI * 2;
    const spin = radius * 0.9;
    const spread = 0.35 + radius * 0.06;
    const rx = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spread * 2;
    const ry = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spread * 0.6;
    const rz = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * spread * 2;
    galaxy.set([Math.cos(branch + spin) * radius + rx, ry, Math.sin(branch + spin) * radius + rz], i * 3);

    // 2) ringed planet: 55% sphere shell, 45% ring
    if (i % 20 < 11) {
      const y = 1 - (i / count) * 2;
      const rr = Math.sqrt(1 - y * y);
      const th = i * 2.399963;
      const s = 2.2 + (Math.random() - 0.5) * 0.08;
      planet.set([Math.cos(th) * rr * s, y * s, Math.sin(th) * rr * s], i * 3);
    } else {
      const a = Math.random() * Math.PI * 2;
      const ringR = 3.1 + Math.random() * 1.6;
      const x = Math.cos(a) * ringR;
      const z = Math.sin(a) * ringR;
      const tilt = -0.35;
      planet.set([x, z * Math.sin(tilt) + (Math.random() - 0.5) * 0.06, z * Math.cos(tilt)], i * 3);
    }

    // 3) wormhole tunnel along z
    const ta = Math.random() * Math.PI * 2;
    const tr = 2.4 + Math.sin(ta * 3) * 0.25 + (Math.random() - 0.5) * 0.5;
    tunnel.set([Math.cos(ta) * tr, Math.sin(ta) * tr, (Math.random() - 0.5) * 12], i * 3);

    // colour: cyan core → blue → violet edges, a few pink sparks
    const t = Math.min(radius / 6.5, 1);
    c.copy(cyan).lerp(blue, Math.min(t * 1.6, 1)).lerp(violet, Math.max(t - 0.45, 0) * 1.8);
    if (Math.random() < 0.04) c.copy(pink);
    color.set([c.r, c.g, c.b], i * 3);
  }
  return { galaxy, planet, tunnel, random, color };
}

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { gl } = useThree();
  const shapes = useMemo(() => buildShapes(count), [count]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: 0 },
          uWarp: { value: 0 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        },
      }),
    [gl]
  );
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const u = material.uniforms;
    const dt = Math.min(delta, 0.05);
    if (!reduced) u.uTime.value += dt;
    // Shape follows page progress: galaxy (top) → planet (middle) → wormhole (end).
    const target = scrollState.progress * 2;
    u.uMorph.value += (target - u.uMorph.value) * (reduced ? 1 : 0.05);
    const v = Math.min(Math.abs(scrollState.velocity), 60);
    u.uWarp.value += (v * 0.06 - u.uWarp.value) * 0.1;

    const g = group.current!;
    if (!reduced) g.rotation.y += dt * (0.06 + v * 0.004);
    mouse.current.x += (state.pointer.x - mouse.current.x) * 0.04;
    mouse.current.y += (state.pointer.y - mouse.current.y) * 0.04;
    const tunnelMix = Math.max(0, Math.min(1, u.uMorph.value - 1));
    g.rotation.x = 0.55 - tunnelMix * 0.55 + mouse.current.y * 0.15;
    g.rotation.z = mouse.current.x * 0.08;
    g.position.x = 2.2 * (1 - tunnelMix) * (state.size.width > 900 ? 1 : 0);
  });

  return (
    <group ref={group}>
      <points material={material} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[shapes.galaxy, 3]} />
          <bufferAttribute attach="attributes-aPlanet" args={[shapes.planet, 3]} />
          <bufferAttribute attach="attributes-aTunnel" args={[shapes.tunnel, 3]} />
          <bufferAttribute attach="attributes-aRandom" args={[shapes.random, 1]} />
          <bufferAttribute attach="attributes-aColor" args={[shapes.color, 3]} />
        </bufferGeometry>
      </points>
    </group>
  );
}

export default function Galaxy() {
  const reduced = prefersReducedMotion();
  const small = typeof window !== "undefined" && window.innerWidth < 700;
  return (
    <div className="galaxy" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 9], fov: 60 }}
        dpr={[1, 1.75]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Particles count={small ? 4500 : 9000} reduced={reduced} />
      </Canvas>
    </div>
  );
}
