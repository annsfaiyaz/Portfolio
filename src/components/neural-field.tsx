"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { theme } from "@/config/theme";
import { copy } from "@/data/copy";
import { useHeroMotion } from "@/hooks/use-hero-motion";
import {
  createNeuralTopology,
  projectNeuralNodes,
  traceNeuralSignal,
} from "@/lib/neural-topology";
import styles from "./hero.module.css";

type Mode = "structure" | "signal";
type NeuralControls = {
  play: (enabled: boolean) => void;
  mode: (next: Mode) => void;
  send: (origin?: number) => void;
};

const topology = createNeuralTopology(
  theme.neural.nodes,
  theme.neural.connections,
);
const fallbackNodes = projectNeuralNodes(topology.nodes, 560, 480);
const fallbackSignal = traceNeuralSignal(topology.neighbors, 17);
const edgePath = (accent: boolean) =>
  topology.edges
    .filter(
      ([a, b]) =>
        !accent || (fallbackSignal[a] > 0.25 && fallbackSignal[b] < 0.5),
    )
    .map(([a, b]) => {
      const start = fallbackNodes[a];
      const end = fallbackNodes[b];
      return `M${start.x.toFixed(2)},${start.y.toFixed(2)}L${end.x.toFixed(2)},${end.y.toFixed(2)}`;
    })
    .join("");

function rgba(hex: string, alpha: number) {
  const value = parseInt(hex.trim().replace("#", ""), 16);
  return `rgba(${(value >> 16) & 255},${(value >> 8) & 255},${value & 255},${alpha})`;
}

export function NeuralField() {
  const figureRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controlsRef = useRef<NeuralControls | null>(null);
  const playing = useHeroMotion(figureRef);
  const [mode, setMode] = useState<Mode>("signal");
  const [signalsSent, setSignalsSent] = useState(0);
  const sendSignal = useCallback((origin?: number) => {
    controlsRef.current?.send(origin);
    setMode("signal");
    setSignalsSent((count) => count + 1);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let pulseStart = -2;
    let enabled = false;
    let currentMode: Mode = "signal";
    let hovered: number | null = null;
    let origin = 17;
    let signal = fallbackSignal;
    let foreground = "";
    let accent = "";
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let projected = projectNeuralNodes(topology.nodes, 1, 1);

    function readPalette() {
      const palette = getComputedStyle(document.documentElement);
      foreground = palette.getPropertyValue("--foreground").trim();
      accent = palette.getPropertyValue("--accent").trim();
    }

    function draw() {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      projected = projectNeuralNodes(
        topology.nodes,
        width,
        height,
        -0.35 + elapsed * 0.065 + pointer.x * 0.3,
        -0.16 + pointer.y * 0.22,
      );
      const phase = enabled
        ? ((elapsed - pulseStart) % theme.neural.signalPeriod) / 3.5 - 0.15
        : 0.38;
      const strengths = signal.map((distance, index) => {
        const wave =
          currentMode === "signal"
            ? Math.exp(-(((distance - phase) / 0.085) ** 2))
            : 0;
        if (hovered === index) return 1;
        if (hovered !== null && topology.neighbors[hovered].includes(index)) {
          return Math.max(wave, 0.7);
        }
        return wave;
      });

      const sortedEdges = [...topology.edges].sort(
        ([a, b], [c, d]) =>
          projected[a].z + projected[b].z - projected[c].z - projected[d].z,
      );
      for (const [a, b] of sortedEdges) {
        const start = projected[a];
        const end = projected[b];
        const depth = Math.max(0, Math.min(1, (start.z + end.z + 2.4) / 4.8));
        const strength = Math.min(strengths[a], strengths[b]);
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.lineWidth = strength > 0.15 ? 1.15 : 0.65;
        ctx.strokeStyle = rgba(
          strength > 0.15 ? accent : foreground,
          strength > 0.15 ? 0.16 + strength * 0.7 : 0.04 + depth * 0.22,
        );
        ctx.stroke();
      }
      const sortedNodes = projected
        .map((point, index) => ({ ...point, index }))
        .sort((a, b) => a.z - b.z);
      for (const node of sortedNodes) {
        const front = Math.max(0, Math.min(1, (node.z + 1.2) / 2.4));
        const strength = strengths[node.index];
        ctx.beginPath();
        ctx.arc(
          node.x,
          node.y,
          0.65 + front * 0.8 + strength * 1.6,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = rgba(
          strength > 0.2 ? accent : foreground,
          0.18 + front * 0.48 + strength * 0.25,
        );
        ctx.shadowBlur = strength > 0.65 ? 12 : 0;
        ctx.shadowColor = accent;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (hovered !== null) {
        const node = projected[hovered];
        ctx.beginPath();
        ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(accent, 0.65);
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }
    }

    function animate(now: number) {
      if (!enabled) return;
      elapsed += lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;
      draw();
      frame = requestAnimationFrame(animate);
    }

    function resize() {
      const bounds = stage!.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        theme.neural.maxPixelRatio,
      );
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    }

    function move(event: PointerEvent) {
      if (!enabled || event.pointerType !== "mouse") return;
      const bounds = canvas!.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      pointer.targetX = x / width - 0.5;
      pointer.targetY = y / height - 0.5;
      let nearest = 24 ** 2;
      hovered = null;
      projected.forEach((node, index) => {
        const distance = (node.x - x) ** 2 + (node.y - y) ** 2;
        if (distance < nearest) {
          nearest = distance;
          hovered = index;
        }
      });
    }

    function leave() {
      hovered = null;
      pointer.targetX = 0;
      pointer.targetY = 0;
    }

    function click() {
      sendSignal(hovered ?? undefined);
    }

    controlsRef.current = {
      play(next) {
        cancelAnimationFrame(frame);
        enabled = next;
        lastFrame = 0;
        if (enabled) frame = requestAnimationFrame(animate);
        else {
          leave();
          draw();
        }
      },
      mode(next) {
        currentMode = next;
        draw();
      },
      send(seed) {
        origin = seed ?? (origin + 37) % topology.nodes.length;
        signal = traceNeuralSignal(topology.neighbors, origin);
        pulseStart = elapsed;
        currentMode = "signal";
        draw();
      },
    };
    readPalette();
    resize();
    stage.dataset.ready = "true";
    const resizeObserver = new ResizeObserver(resize);
    const paletteObserver = new MutationObserver(() => {
      readPalette();
      if (!enabled) draw();
    });
    resizeObserver.observe(stage);
    paletteObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    canvas.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("click", click);
    return () => {
      enabled = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      paletteObserver.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("click", click);
      controlsRef.current = null;
      delete stage.dataset.ready;
    };
  }, [sendSignal]);

  useEffect(() => controlsRef.current?.play(playing), [playing]);
  useEffect(() => controlsRef.current?.mode(mode), [mode]);

  return (
    <figure
      ref={figureRef}
      className={styles.neural}
      aria-labelledby="neural-caption"
    >
      <figcaption id="neural-caption" className={styles.figureHeader}>
        <span className={styles.figureIndex}>01 /</span>
        <span>{copy.hero.neural.title}</span>
        <span className={styles.figureState}>
          <span aria-hidden="true" />
          {playing ? copy.hero.neural.live : copy.hero.neural.still}
        </span>
      </figcaption>
      <div ref={stageRef} className={styles.neuralStage}>
        <span className={styles.axisTop} aria-hidden="true">
          Y
        </span>
        <span className={styles.axisSide} aria-hidden="true">
          X
        </span>
        <svg
          className={styles.neuralFallback}
          viewBox="0 0 560 480"
          aria-hidden="true"
        >
          <path
            d={edgePath(false)}
            fill="none"
            stroke="var(--foreground)"
            strokeWidth="0.65"
            opacity="0.18"
          />
          <path
            d={edgePath(true)}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
            opacity="0.7"
          />
          {/* Match path precision: trig results can differ between JS runtimes. */}
          {fallbackNodes.map((node, index) => (
            <circle
              key={index}
              cx={node.x.toFixed(2)}
              cy={node.y.toFixed(2)}
              r="1.25"
              fill="var(--foreground)"
              opacity="0.6"
            />
          ))}
        </svg>
        <canvas
          ref={canvasRef}
          className={styles.neuralCanvas}
          aria-hidden="true"
        />
        <span className={styles.stageNote}>{copy.hero.neural.note}</span>
      </div>
      <div className={styles.figureControls}>
        <div
          className={styles.modeControls}
          role="group"
          aria-label="Neural graphic display"
        >
          {(["structure", "signal"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              onClick={() => setMode(option)}
            >
              {copy.hero.neural[option]}
            </button>
          ))}
        </div>
        <button
          className={styles.signalButton}
          type="button"
          onClick={() => sendSignal()}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M2 10h4l2-5 4 10 2-5h4"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </svg>
          {copy.hero.neural.send}
        </button>
      </div>
      <p className="sr-only" role="status">
        {signalsSent > 0 ? `${copy.hero.neural.sent} ${signalsSent}.` : ""}
      </p>
    </figure>
  );
}
