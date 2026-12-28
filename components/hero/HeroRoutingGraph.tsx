"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { HeroRoutingGraphFallback } from "@/components/hero/HeroRoutingGraphFallback";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface GraphNode {
  pos: [number, number, number];
  baseScale: number;
}

const GRAPH_NODES: GraphNode[] = [
  { pos: [-2.15, -0.55, 0.72], baseScale: 1.15 },  // 0 — default source
  { pos: [-1.45, 0.85, 0.35], baseScale: 0.92 },   // 1
  { pos: [-1.15, -1.05, 0.25], baseScale: 0.95 },  // 2
  { pos: [-0.45, -0.15, 0.95], baseScale: 1.0 },   // 3
  { pos: [-0.55, 1.25, -0.42], baseScale: 0.85 },  // 4
  { pos: [0.38, 0.62, 0.52], baseScale: 0.96 },    // 5
  { pos: [0.45, -0.92, -0.25], baseScale: 0.92 },  // 6
  { pos: [1.18, -0.05, 0.38], baseScale: 0.88 },   // 7
  { pos: [1.95, 0.82, -0.22], baseScale: 1.18 },   // 8 — default target
  { pos: [-1.72, 0.38, -0.95], baseScale: 0.8 },   // 9
  { pos: [-0.25, -1.25, -0.92], baseScale: 0.82 }, // 10
  { pos: [1.35, -0.96, -0.82], baseScale: 0.82 },  // 11
  { pos: [0.78, 1.38, -0.85], baseScale: 0.82 },   // 12
  { pos: [2.05, -0.52, 0.68], baseScale: 0.9 },    // 13
];

const GRAPH_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 9],
  [1, 3], [1, 4], [1, 9],
  [2, 3], [2, 6], [2, 10],
  [3, 4], [3, 5], [3, 6], [3, 7],
  [4, 5], [4, 9], [4, 12],
  [5, 7], [5, 8], [5, 12],
  [6, 7], [6, 10], [6, 11], [6, 13],
  [7, 8], [7, 11], [7, 13],
  [8, 12], [8, 13],
  [9, 10], [10, 11], [11, 13],
];

function computeDijkstra(source: number, target: number): number[] {
  const n = GRAPH_NODES.length;
  const dist = new Array<number>(n).fill(Infinity);
  const prev = new Array<number>(n).fill(-1);
  const visited = new Array<boolean>(n).fill(false);

  dist[source] = 0;

  const adj: Array<Array<{ to: number; w: number }>> = Array.from({ length: n }, () => []);
  for (const [a, b] of GRAPH_EDGES) {
    const pa = GRAPH_NODES[a].pos;
    const pb = GRAPH_NODES[b].pos;
    const w = Math.hypot(pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]);
    adj[a].push({ to: b, w });
    adj[b].push({ to: a, w });
  }

  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    let best = Infinity;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && dist[i] < best) {
        best = dist[i];
        u = i;
      }
    }
    if (u === -1 || u === target) break;
    visited[u] = true;
    for (const edge of adj[u]) {
      const alt = dist[u] + edge.w;
      if (alt < dist[edge.to]) {
        dist[edge.to] = alt;
        prev[edge.to] = u;
      }
    }
  }

  const path: number[] = [];
  let curr = target;
  while (curr !== -1) {
    path.unshift(curr);
    curr = prev[curr];
  }
  return path.length > 1 ? path : [source, target];
}

function edgeKey(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

function getThemeColors() {
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.dataset.theme === "dark";
  return isDark
    ? {
        edge: 0x5c5291,
        edgeOpacity: 0.48,
        activeEdge: 0x8c9eff,
        nodeBase: 0xc5bce8,
        nodeActive: 0x5eead4,
        highlight: 0xff7a59,
        grid: 0x3b3166,
        gridOpacity: 0.34,
        ring: 0x8c9eff,
      }
    : {
        edge: 0x738196,
        edgeOpacity: 0.42,
        activeEdge: 0x2347c5,
        nodeBase: 0x14213d,
        nodeActive: 0x2347c5,
        highlight: 0xe8a317,
        grid: 0x9aa5b1,
        gridOpacity: 0.28,
        ring: 0x2347c5,
      };
}

/**
 * Interactive 3D Dijkstra Shortest-Path Routing Graph (Three.js).
 * Inspired directly by Priyanka Yadav's MARG emergency routing project & DSA foundations.
 * - Zero new text (pure visual affordance via hover scale, ring highlight, and click-to-reroute).
 * - Non-blocking on touch screens (touch-action: pan-y).
 * - Pauses rendering automatically when off-screen or when tab is hidden.
 * - Falls back cleanly to static isometric SVG if WebGL fails or reduced-motion is set.
 */
export function HeroRoutingGraph() {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = "routing-graph-canvas";
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.touchAction = "pan-y";
    host.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0.3, 6.9);

    // Subtle crisp studio lights for clean matte 3D form
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
    keyLight.position.set(4, 6, 5);
    const rimLight = new THREE.DirectionalLight(0x9bb3ff, 0.45);
    rimLight.position.set(-5, -2, -3);
    scene.add(ambient, keyLight, rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.x = 0.22;
    rootGroup.rotation.y = -0.28;
    scene.add(rootGroup);

    // Architectural reference ground plane (subtle isometric grid)
    const gridGroup = new THREE.Group();
    const gridMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.28 });
    const gridSize = 2.6;
    const gridDivs = 6;
    const gridVerts: number[] = [];
    for (let i = 0; i <= gridDivs; i++) {
      const t = -gridSize + (2 * gridSize * i) / gridDivs;
      gridVerts.push(-gridSize, -1.65, t * 0.65, gridSize, -1.65, t * 0.65);
      gridVerts.push(t, -1.65, -gridSize * 0.65, t, -1.65, gridSize * 0.65);
    }
    const gridGeom = new THREE.BufferGeometry();
    gridGeom.setAttribute("position", new THREE.Float32BufferAttribute(gridVerts, 3));
    gridGroup.add(new THREE.LineSegments(gridGeom, gridMat));
    rootGroup.add(gridGroup);

    // Edges (base lines + thick cylinder highlights for active shortest path)
    const baseEdgeMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.42 });
    const edgeVerts: number[] = [];
    for (const [a, b] of GRAPH_EDGES) {
      edgeVerts.push(...GRAPH_NODES[a].pos, ...GRAPH_NODES[b].pos);
    }
    const edgeGeom = new THREE.BufferGeometry();
    edgeGeom.setAttribute("position", new THREE.Float32BufferAttribute(edgeVerts, 3));
    const baseEdges = new THREE.LineSegments(edgeGeom, baseEdgeMat);
    rootGroup.add(baseEdges);

    const activeEdgeMat = new THREE.MeshStandardMaterial({
      roughness: 0.35,
      metalness: 0.1,
    });
    const activeEdgeMeshes = new Map<string, THREE.Mesh>();
    const cylGeom = new THREE.CylinderGeometry(0.026, 0.026, 1, 8);
    const upVec = new THREE.Vector3(0, 1, 0);

    for (const [a, b] of GRAPH_EDGES) {
      const pa = new THREE.Vector3(...GRAPH_NODES[a].pos);
      const pb = new THREE.Vector3(...GRAPH_NODES[b].pos);
      const dir = new THREE.Vector3().subVectors(pb, pa);
      const len = dir.length();
      const mesh = new THREE.Mesh(cylGeom, activeEdgeMat);
      mesh.position.copy(pa).addScaledVector(dir, 0.5);
      mesh.scale.set(1, len, 1);
      mesh.quaternion.setFromUnitVectors(upVec, dir.clone().normalize());
      mesh.visible = false;
      activeEdgeMeshes.set(edgeKey(a, b), mesh);
      rootGroup.add(mesh);
    }

    // Nodes
    const nodeGeom = new THREE.SphereGeometry(0.115, 22, 22);
    const nodeMeshes: THREE.Mesh[] = [];
    const nodeMaterials: THREE.MeshStandardMaterial[] = [];

    for (let i = 0; i < GRAPH_NODES.length; i++) {
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.12 });
      const mesh = new THREE.Mesh(nodeGeom, mat);
      mesh.position.set(...GRAPH_NODES[i].pos);
      mesh.scale.setScalar(GRAPH_NODES[i].baseScale);
      mesh.userData = { nodeIndex: i };
      nodeMeshes.push(mesh);
      nodeMaterials.push(mat);
      rootGroup.add(mesh);
    }

    // Interactive hover/target ring
    const ringGeom = new THREE.RingGeometry(0.17, 0.215, 32);
    const sourceRingMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    const targetRingMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
    const hoverRingMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.9 });

    const sourceRing = new THREE.Mesh(ringGeom, sourceRingMat);
    const targetRing = new THREE.Mesh(ringGeom, targetRingMat);
    const hoverRing = new THREE.Mesh(ringGeom, hoverRingMat);
    hoverRing.visible = false;
    rootGroup.add(sourceRing, targetRing, hoverRing);

    // Restrained amber signal pulse traveling along computed shortest path
    const pulseGeom = new THREE.SphereGeometry(0.082, 18, 18);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xe8a317 });
    const pulseMesh = new THREE.Mesh(pulseGeom, pulseMat);
    rootGroup.add(pulseMesh);

    let sourceIdx = 0;
    let targetIdx = 8;
    let currentPath = computeDijkstra(sourceIdx, targetIdx);
    let pathSet = new Set(currentPath);
    let pathEdgeSet = new Set<string>();
    let hoveredIdx: number | null = null;
    let pulseProgress = 0;

    function rebuildPathSets() {
      currentPath = computeDijkstra(sourceIdx, targetIdx);
      pathSet = new Set(currentPath);
      pathEdgeSet = new Set<string>();
      for (let i = 0; i < currentPath.length - 1; i++) {
        pathEdgeSet.add(edgeKey(currentPath[i], currentPath[i + 1]));
      }
      activeEdgeMeshes.forEach((mesh, key) => {
        mesh.visible = pathEdgeSet.has(key);
      });
      pulseProgress = 0;
    }

    function applyColors() {
      const c = getThemeColors();
      baseEdgeMat.color.setHex(c.edge);
      baseEdgeMat.opacity = c.edgeOpacity;
      activeEdgeMat.color.setHex(c.activeEdge);
      gridMat.color.setHex(c.grid);
      gridMat.opacity = c.gridOpacity;
      sourceRingMat.color.setHex(c.ring);
      targetRingMat.color.setHex(c.highlight);
      hoverRingMat.color.setHex(c.ring);
      pulseMat.color.setHex(c.highlight);

      nodeMaterials.forEach((mat, idx) => {
        if (idx === targetIdx) {
          mat.color.setHex(c.highlight);
        } else if (idx === sourceIdx || pathSet.has(idx)) {
          mat.color.setHex(c.nodeActive);
        } else {
          mat.color.setHex(c.nodeBase);
        }
      });
    }

    rebuildPathSets();
    applyColors();

    // Pointer & raycasting
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    let pointerX = 0;
    let pointerY = 0;
    let isPointerInside = false;

    const updateSize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(240, rect.width);
      const h = Math.max(220, rect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(host);

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointerNdc.set(pointerX, -pointerY);
      isPointerInside = true;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(nodeMeshes, false);
      hoveredIdx = hits.length > 0 ? (hits[0].object.userData.nodeIndex as number) : null;
      renderer.domElement.style.cursor = hoveredIdx !== null ? "pointer" : "grab";
    };

    const onPointerLeave = () => {
      isPointerInside = false;
      hoveredIdx = null;
      pointerNdc.set(99, 99);
      renderer.domElement.style.cursor = "default";
    };

    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.set(
        ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
        -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(nodeMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.nodeIndex as number;
        if (idx === targetIdx) {
          // Cycle to another distant node when clicking the current target
          const next = (idx + 5) % GRAPH_NODES.length;
          targetIdx = next === sourceIdx ? (next + 1) % GRAPH_NODES.length : next;
        } else if (idx === sourceIdx) {
          const prevTarget = targetIdx;
          targetIdx = sourceIdx;
          sourceIdx = prevTarget;
        } else {
          targetIdx = idx;
        }
        rebuildPathSets();
        applyColors();
      } else {
        // Clicking anywhere on the canvas cycles to a new shortest-path endpoint
        const next = (targetIdx + 3) % GRAPH_NODES.length;
        targetIdx = next === sourceIdx ? (next + 2) % GRAPH_NODES.length : next;
        rebuildPathSets();
        applyColors();
      }
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove, { passive: true });
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);
    renderer.domElement.addEventListener("click", onClick);

    // Watch light/dark theme switches live
    const themeObserver = new MutationObserver(() => applyColors());
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Pause animation completely when off-screen or tab hidden
    let inView = true;
    let tabVisible = !document.hidden;
    let raf = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();

    const renderFrame = (now: number) => {
      if (!inView || !tabVisible) {
        raf = 0;
        return;
      }

      const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      // Calm architectural rotation + pointer response
      const targetRotY = isPointerInside ? pointerX * 0.42 : Math.sin(elapsed * 0.34) * 0.34 - 0.16;
      const targetRotX = isPointerInside ? 0.18 + pointerY * 0.22 : 0.22 + Math.cos(elapsed * 0.24) * 0.08;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * Math.min(1, dt * 3.8);
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * Math.min(1, dt * 3.8);

      // Node scaling feedback on hover and active path
      nodeMeshes.forEach((mesh, idx) => {
        const base = GRAPH_NODES[idx].baseScale;
        const boost =
          idx === hoveredIdx
            ? 1.48
            : idx === targetIdx
              ? 1.18 + Math.sin(elapsed * 3.2) * 0.08
              : idx === sourceIdx
                ? 1.12
                : pathSet.has(idx)
                  ? 1.05
                  : 1;
        const nextScale = base * boost;
        const cur = mesh.scale.x;
        mesh.scale.setScalar(cur + (nextScale - cur) * Math.min(1, dt * 10));
      });

      // Rings face the camera cleanly
      sourceRing.position.copy(nodeMeshes[sourceIdx].position);
      sourceRing.quaternion.copy(rootGroup.quaternion).invert().multiply(camera.quaternion);
      targetRing.position.copy(nodeMeshes[targetIdx].position);
      targetRing.quaternion.copy(rootGroup.quaternion).invert().multiply(camera.quaternion);
      const tRingPulse = 1 + Math.sin(elapsed * 2.8) * 0.14;
      targetRing.scale.setScalar(tRingPulse);

      if (hoveredIdx !== null) {
        hoverRing.visible = true;
        hoverRing.position.copy(nodeMeshes[hoveredIdx].position);
        hoverRing.quaternion.copy(rootGroup.quaternion).invert().multiply(camera.quaternion);
        hoverRing.scale.setScalar(1.25);
      } else {
        hoverRing.visible = false;
      }

      // Single amber signal pulse traveling smoothly along shortest path
      const segments = Math.max(1, currentPath.length - 1);
      pulseProgress = (((pulseProgress + dt * 0.58) % 1) + 1) % 1;
      const scaled = pulseProgress * segments;
      const segIdx = Math.max(0, Math.min(segments - 1, Math.floor(scaled)));
      const localT = scaled - segIdx;
      const nodeA = GRAPH_NODES[currentPath[segIdx]];
      const nodeB = GRAPH_NODES[currentPath[segIdx + 1]];
      if (nodeA && nodeB) {
        pA.set(...nodeA.pos);
        pB.set(...nodeB.pos);
        pulseMesh.position.lerpVectors(pA, pB, localT);
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (inView && tabVisible && raf === 0) {
        lastTime = performance.now();
        raf = requestAnimationFrame(renderFrame);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
        else if (raf !== 0) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(host);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      if (tabVisible) startLoop();
      else if (raf !== 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      if (raf !== 0) cancelAnimationFrame(raf);
      io.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      renderer.domElement.removeEventListener("click", onClick);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      gridGeom.dispose();
      gridMat.dispose();
      edgeGeom.dispose();
      baseEdgeMat.dispose();
      cylGeom.dispose();
      activeEdgeMat.dispose();
      nodeGeom.dispose();
      nodeMaterials.forEach((m) => m.dispose());
      ringGeom.dispose();
      sourceRingMat.dispose();
      targetRingMat.dispose();
      hoverRingMat.dispose();
      pulseGeom.dispose();
      pulseMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reduceMotion]);

  if (reduceMotion || webglFailed) {
    return <HeroRoutingGraphFallback />;
  }

  return <div ref={hostRef} className="routing-graph-host" />;
}
