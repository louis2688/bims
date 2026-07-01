"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

// Human-brain-shaped neural graph on a 2D canvas. Nodes are anchored to points
// sampled inside a brain silhouette (side profile); a spring mesh + perpetual
// idle motion (breathing scale + per-node drift) keeps it alive, and "signal"
// pulses travel the synapses like neurons firing. Themed from CSS vars,
// follows light/dark, respects prefers-reduced-motion. GSAP does the reveal.

function cssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#888";
}

interface GNode {
  bx: number; by: number;      // base anchor (normalized-derived px, in shape space)
  x: number; y: number;        // live position
  vx: number; vy: number;
  r: number;
  phase: number; speed: number;
  col: "accent" | "gold" | "sage" | "navy";
}

interface Pulse { e: number; t: number; speed: number; }

const NODE_COUNT = 140;
const K_NEIGHBORS = 3;

export function BrainGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- build node set scattered across (most of) the canvas ----
    const rnd = (() => { let s = 20260702; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
    const cols: GNode["col"][] = ["accent", "accent", "accent", "accent", "sage", "gold"];
    const nodes: GNode[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const nx = 2 + rnd() * 96, ny = 2 + rnd() * 88; // fill shape space margins
      nodes.push({
        bx: nx, by: ny, x: nx, y: ny, vx: 0, vy: 0,
        r: 1.8 + rnd() * 1.8,
        phase: rnd() * Math.PI * 2, speed: 0.4 + rnd() * 0.8,
        col: cols[Math.floor(rnd() * cols.length)],
      });
    }
    // scatter a few brighter navy hub neurons
    for (let i = 0; i < 10; i++) {
      const n = nodes[Math.floor(rnd() * nodes.length)];
      if (n) { n.col = "navy"; n.r = 3.5 + rnd() * 2; }
    }

    // ---- k-nearest-neighbor synapse mesh ----
    const edges: [number, number][] = [];
    const seen = new Set<string>();
    for (let i = 0; i < nodes.length; i++) {
      const dists = nodes
        .map((n, j) => ({ j, d: (n.bx - nodes[i].bx) ** 2 + (n.by - nodes[i].by) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, K_NEIGHBORS);
      for (const { j } of dists) {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) { seen.add(key); edges.push(i < j ? [i, j] : [j, i]); }
      }
    }
    const adj: number[][] = nodes.map(() => []);
    edges.forEach(([a, b], ei) => { adj[a].push(ei); adj[b].push(ei); });

    // ---- theme ----
    let theme = { accent: "", gold: "", sage: "", navy: "", line: "", ink: "" };
    const readTheme = () => {
      theme = {
        accent: cssVar("--accent"), gold: cssVar("--gold"), sage: cssVar("--sage"),
        navy: cssVar("--navy"), line: cssVar("--line"), ink: cssVar("--ink-soft"),
      };
    };
    const colOf = (c: GNode["col"]) => theme[c];

    // ---- layout mapping (shape space -> canvas px) ----
    let W = 0, H = 0, dpr = 1, ox = 0, oy = 0, sx = 1, sy = 1;
    const fit = () => {
      const rect = wrap.getBoundingClientRect();
      W = rect.width; H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const pad = 0.8; // occupy ~80% of the canvas on each axis
      sx = (W * pad) / 100;
      sy = (H * pad) / 92;
      ox = (W - 100 * sx) / 2;
      oy = (H - 92 * sy) / 2;
    };

    const mouse = { x: -1e4, y: -1e4, active: false };
    let hover = -1;

    const step = (t: number) => {
      const cx = 50, cy = 46;
      const breathe = 1 + 0.035 * Math.sin(t * 0.7);
      hover = -1; let hoverD = 24 / Math.min(sx, sy);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        // oscillating anchor (perpetual drift) around breathing brain
        const ax = cx + (n.bx - cx) * breathe + Math.sin(t * n.speed + n.phase) * 1.6;
        const ay = cy + (n.by - cy) * breathe + Math.cos(t * n.speed + n.phase * 1.3) * 1.6;
        n.vx += (ax - n.x) * 0.06;
        n.vy += (ay - n.y) * 0.06;
      }
      // synapse springs (keep mesh taut)
      for (const [a, b] of edges) {
        const na = nodes[a], nb = nodes[b];
        const dx = nb.x - na.x, dy = nb.y - na.y;
        const d = Math.hypot(dx, dy) || 0.01;
        const rest = Math.hypot(nb.bx - na.bx, nb.by - na.by);
        const f = (d - rest) * 0.02;
        na.vx += (dx / d) * f; na.vy += (dy / d) * f;
        nb.vx -= (dx / d) * f; nb.vy -= (dy / d) * f;
      }
      // mouse push + hover pick + integrate (positions are in shape space)
      const msx = (mouse.x - ox) / sx, msy = (mouse.y - oy) / sy;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (mouse.active) {
          const dx = n.x - msx, dy = n.y - msy, d = Math.hypot(dx, dy) || 0.01;
          if (d < 18) { const f = (18 - d) * 0.05 / d; n.vx += dx * f; n.vy += dy * f; }
          if (d < hoverD) { hoverD = d; hover = i; }
        }
        n.vx *= 0.9; n.vy *= 0.9;
        n.x += n.vx; n.y += n.vy;
      }
    };

    // ---- firing pulses ----
    const pulses: Pulse[] = [];
    let pulseAcc = 0;
    const spawnPulse = () => { pulses.push({ e: Math.floor(rnd() * edges.length), t: 0, speed: 0.5 + rnd() * 0.7 }); };

    const S = (x: number) => ox + x * sx;
    const T = (y: number) => oy + y * sy;

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, W, H);
      const hi = hover >= 0 ? new Set(adj[hover].flatMap((ei) => edges[ei])) : null;

      // edges
      for (let ei = 0; ei < edges.length; ei++) {
        const [a, b] = edges[ei];
        const lit = hover >= 0 && (a === hover || b === hover);
        ctx.beginPath();
        ctx.moveTo(S(nodes[a].x), T(nodes[a].y));
        ctx.lineTo(S(nodes[b].x), T(nodes[b].y));
        ctx.strokeStyle = lit ? theme.accent : theme.line;
        ctx.globalAlpha = lit ? 0.9 : 0.32;
        ctx.lineWidth = lit ? 1.3 : 0.7;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // firing pulses (dot traveling along a synapse)
      if (!reduce) {
        pulseAcc += dt;
        while (pulseAcc > 0.28 && pulses.length < 26) { spawnPulse(); pulseAcc -= 0.28; }
        for (let p = pulses.length - 1; p >= 0; p--) {
          const pu = pulses[p];
          pu.t += dt * pu.speed;
          if (pu.t >= 1) { pulses.splice(p, 1); continue; }
          const [a, b] = edges[pu.e];
          const px = S(nodes[a].x + (nodes[b].x - nodes[a].x) * pu.t);
          const py = T(nodes[a].y + (nodes[b].y - nodes[a].y) * pu.t);
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = theme.gold;
          ctx.shadowColor = theme.gold; ctx.shadowBlur = 10;
          ctx.globalAlpha = Math.sin(pu.t * Math.PI);
          ctx.fill();
        }
        ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      }

      // nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const lit = hover >= 0 && (i === hover || hi?.has(i));
        const c = colOf(n.col);
        ctx.beginPath();
        ctx.arc(S(n.x), T(n.y), lit ? n.r + 1.4 : n.r, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.shadowColor = c; ctx.shadowBlur = lit ? 16 : 6;
        ctx.globalAlpha = hover >= 0 && !lit ? 0.4 : 1;
        ctx.fill();
      }
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    };

    let raf = 0, last = 0;
    const loop = (ms: number) => {
      const t = ms / 1000;
      const dt = last ? Math.min(t - last, 0.05) : 0.016;
      last = t;
      step(t); draw(dt);
      raf = requestAnimationFrame(loop);
    };

    readTheme();
    fit();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; mouse.x = -1e4; mouse.y = -1e4; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(fit); ro.observe(wrap);
    const mo = new MutationObserver(readTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    if (reduce) { for (let i = 0; i < 200; i++) step(i * 0.016); draw(0.016); }
    else raf = requestAnimationFrame(loop);

    const intro = gsap.fromTo(
      wrap, { autoAlpha: 0, scale: 0.92 },
      { autoAlpha: 1, scale: 1, duration: 1.2, ease: "power2.out" }
    );

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      ro.disconnect(); mo.disconnect(); intro.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0" aria-hidden="true">
      {/* background reference image at 10% opacity; hides if file absent */}
      <img
        src="/brain-bg.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-10 pointer-events-none"
        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
      />
      <canvas ref={canvasRef} className="relative h-full w-full" />
    </div>
  );
}
