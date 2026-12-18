"use client";
// The always-on centerpiece: a live "system" in WebGL.
//  • Top of the page:   a neural network: layered nodes, glowing edges, data packets in flight.
//  • Middle:            the same points re-form into a wireframe globe (lat/long lines).
//  • Bottom:            they flatten into an undulating data grid, like a terrain of metrics.
// Scroll speed spins it faster; the mouse tilts it. It never stops moving.
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scrollState, prefersReducedMotion } from "@/lib/motion";

const NODE_LAYERS = [10, 16, 22, 22, 16, 10];

const pointsVertex = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uWarp;
  uniform float uPixelRatio;
  attribute vec3 aGlobe;
  attribute vec3 aGrid;
  attribute float aRandom;
  attribute float aNode;
  varying float vAlpha;
  varying float vNode;
  varying float vHeight;

  void main() {
    float m1 = smoothstep(0.0, 1.0, clamp(uMorph, 0.0, 1.0));
    float m2 = smoothstep(0.0, 1.0, clamp(uMorph - 1.0, 0.0, 1.0));
    vec3 p = mix(mix(position, aGlobe, m1), aGrid, m2);
    float wave = sin(p.x * 0.55 + uTime * 1.1) * cos(p.z * 0.45 + uTime * 0.8);
    p.y += m2 * wave * 0.55;
    vHeight = m2 * (wave * 0.5 + 0.5);
    p += vec3(sin(uTime * 0.6 + aRandom * 20.0), cos(uTime * 0.5 + aRandom * 13.0), 0.0) * 0.03 * (1.0 - m2);
    p.z += uWarp * (aRandom - 0.5) * 1.6;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float nodeMix = aNode * (1.0 - m1) * (1.0 - m2);
    float size = mix(1.6 + aRandom * 1.6, 5.5, nodeMix);
    gl_PointSize = size * uPixelRatio * (14.0 / -mv.z);
    vAlpha = 0.55 + 0.45 * sin(uTime * 1.5 + aRandom * 30.0);
    vNode = nodeMix;
  }
`;

const pointsFragment = /* glsl */ `
  varying float vAlpha;
  varying float vNode;
  varying float vHeight;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    vec3 base = mix(vec3(0.62, 0.68, 0.78), vec3(0.22, 0.74, 0.97), vHeight);
    vec3 col = mix(base, vec3(0.86, 0.95, 1.0), vNode);
    gl_FragColor = vec4(col, a * mix(vAlpha * 0.55, 1.0, vNode));
  }
`;

const packetVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec3 aEnd;
  attribute float aSpeed;
  attribute float aOffset;
  varying float vT;
  void main() {
    float t = fract(uTime * aSpeed + aOffset);
    vT = t;
    vec4 mv = modelViewMatrix * vec4(mix(position, aEnd, t), 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = 6.0 * uPixelRatio * (14.0 / -mv.z);
  }
`;

const packetFragment = /* glsl */ `
  uniform float uOpacity;
  varying float vT;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * sin(vT * 3.14159);
    gl_FragColor = vec4(0.35, 0.82, 1.0, a * uOpacity);
  }
`;

function buildScene(count: number) {
  const net = new Float32Array(count * 3);
  const globe = new Float32Array(count * 3);
  const grid = new Float32Array(count * 3);
  const random = new Float32Array(count);
  const node = new Float32Array(count);

  // 1) Neural network: layered nodes first, then a sparse halo of dust.
  const layerNodes: THREE.Vector3[][] = [];
  let i = 0;
  NODE_LAYERS.forEach((n, L) => {
    const x = (L - (NODE_LAYERS.length - 1) / 2) * 1.55;
    const nodes: THREE.Vector3[] = [];
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      const r = 0.6 + (n / 22) * 1.9;
      const v = new THREE.Vector3(x, Math.sin(a) * r, Math.cos(a) * r);
      nodes.push(v);
      net.set([v.x, v.y, v.z], i * 3);
      node[i] = 1;
      i++;
    }
    layerNodes.push(nodes);
  });
  for (; i < count; i++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    const r = 4.2 + Math.random() * 3.5;
    net.set([Math.sin(ph) * Math.cos(th) * r * 1.3, Math.cos(ph) * r * 0.7, Math.sin(ph) * Math.sin(th) * r], i * 3);
  }

  // 2) Wireframe globe: points along 16 meridians + 11 parallels.
  const R = 3.3;
  for (let j = 0; j < count; j++) {
    random[j] = Math.random();
    const t = Math.random();
    if (j % 2 === 0) {
      const lon = (Math.floor(Math.random() * 16) / 16) * Math.PI * 2;
      const lat = (t - 0.5) * Math.PI;
      globe.set([Math.cos(lat) * Math.cos(lon) * R, Math.sin(lat) * R, Math.cos(lat) * Math.sin(lon) * R], j * 3);
    } else {
      const lat = ((Math.floor(Math.random() * 11) + 0.5) / 11 - 0.5) * Math.PI;
      const lon = t * Math.PI * 2;
      globe.set([Math.cos(lat) * Math.cos(lon) * R, Math.sin(lat) * R, Math.cos(lat) * Math.sin(lon) * R], j * 3);
    }
  }

  // 3) Data grid: an evenly spaced plane below eye level.
  const cols = Math.ceil(Math.sqrt(count * 1.6));
  const rows = Math.ceil(count / cols);
  for (let j = 0; j < count; j++) {
    const cx = j % cols;
    const cz = Math.floor(j / cols);
    grid.set([(cx / (cols - 1) - 0.5) * 26, -2.2, (cz / (rows - 1) - 0.5) * 18 - 2], j * 3);
  }

  // Edges between consecutive layers, and packets that travel along them.
  const edges: number[] = [];
  const ps: number[] = [];
  const pe: number[] = [];
  const speed: number[] = [];
  const offset: number[] = [];
  for (let L = 0; L < layerNodes.length - 1; L++) {
    for (const a of layerNodes[L]) {
      const next = layerNodes[L + 1];
      for (let e = 0; e < 3; e++) {
        const b = next[(Math.random() * next.length) | 0];
        edges.push(a.x, a.y, a.z, b.x, b.y, b.z);
        if (Math.random() < 0.45) {
          ps.push(a.x, a.y, a.z);
          pe.push(b.x, b.y, b.z);
          speed.push(0.25 + Math.random() * 0.5);
          offset.push(Math.random());
        }
      }
    }
  }
  return {
    net, globe, grid, random, node,
    edges: new Float32Array(edges),
    packets: { start: new Float32Array(ps), end: new Float32Array(pe), speed: new Float32Array(speed), offset: new Float32Array(offset) },
  };
}

function Scene({ count, reduced }: { count: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { gl } = useThree();
  const s = useMemo(() => buildScene(count), [count]);
  const pr = Math.min(gl.getPixelRatio(), 2);

  const pointsMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: pointsVertex, fragmentShader: pointsFragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uMorph: { value: 0 }, uWarp: { value: 0 }, uPixelRatio: { value: pr } },
  }), [pr]);
  const packetMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: packetVertex, fragmentShader: packetFragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: pr }, uOpacity: { value: 1 } },
  }), [pr]);
  const lineMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#38bdf8", transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending }), []);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const u = pointsMat.uniforms;
    if (!reduced) { u.uTime.value += dt; packetMat.uniforms.uTime.value += dt; }
    const target = scrollState.progress * 2;
    u.uMorph.value += (target - u.uMorph.value) * (reduced ? 1 : 0.05);
    const v = Math.min(Math.abs(scrollState.velocity), 60);
    u.uWarp.value += (v * 0.05 - u.uWarp.value) * 0.1;

    const netMix = Math.max(0, 1 - u.uMorph.value * 1.6);
    lineMat.opacity = 0.2 * netMix;
    packetMat.uniforms.uOpacity.value = netMix;
    const gridMix = Math.max(0, Math.min(1, u.uMorph.value - 1));

    const g = group.current!;
    if (!reduced) g.rotation.y += dt * (0.08 + v * 0.004) * (1 - gridMix * 0.85);
    mouse.current.x += (state.pointer.x - mouse.current.x) * 0.04;
    mouse.current.y += (state.pointer.y - mouse.current.y) * 0.04;
    g.rotation.x = 0.18 + gridMix * 0.25 + mouse.current.y * 0.12;
    g.rotation.z = mouse.current.x * 0.06;
    const wide = state.size.width > 900;
    g.position.x = (wide ? 2.6 : 0) * (1 - gridMix);
    g.scale.setScalar(wide ? 1 : 0.75);
  });

  return (
    <group ref={group}>
      <points material={pointsMat} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[s.net, 3]} />
          <bufferAttribute attach="attributes-aGlobe" args={[s.globe, 3]} />
          <bufferAttribute attach="attributes-aGrid" args={[s.grid, 3]} />
          <bufferAttribute attach="attributes-aRandom" args={[s.random, 1]} />
          <bufferAttribute attach="attributes-aNode" args={[s.node, 1]} />
        </bufferGeometry>
      </points>
      <lineSegments material={lineMat} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[s.edges, 3]} />
        </bufferGeometry>
      </lineSegments>
      <points material={packetMat} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[s.packets.start, 3]} />
          <bufferAttribute attach="attributes-aEnd" args={[s.packets.end, 3]} />
          <bufferAttribute attach="attributes-aSpeed" args={[s.packets.speed, 1]} />
          <bufferAttribute attach="attributes-aOffset" args={[s.packets.offset, 1]} />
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
        camera={{ position: [0, 0, 10], fov: 55 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Scene count={small ? 3500 : 7000} reduced={reduced} />
      </Canvas>
    </div>
  );
}
