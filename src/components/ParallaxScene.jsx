import React from "react";
import useParallax from "../lib/useParallax.js";
import "./ParallaxScene.css";

/**
 * ParallaxScene (2D)
 * Props:
 * - strength: number (parallax intensity)
 * - layers: array of { cls, depth, rotate, style } to customize shapes
 */
export default function ParallaxScene({ children, strength = 1, layers }) {
  const ref = useParallax({ strength });

  const defaultLayers = [
    { cls: "sq a", depth: 0.05, rotate: 0, style: { left: "6%", top: "18%" } },
    { cls: "cr b", depth: 0.03, rotate: 0, style: { right: "10%", top: "28%" } },
    { cls: "tri c", depth: 0.08, rotate: 0, style: { left: "22%", bottom: "12%" } },
    { cls: "ring d", depth: 0.02, rotate: 0, style: { right: "14%", bottom: "10%" } },
  ];

  const LAYERS = Array.isArray(layers) && layers.length ? layers : defaultLayers;

  return (
    <div className="parallax-scene" ref={ref} aria-hidden="true">
      <div className="grid-overlay" />
      {LAYERS.map((l, idx) => (
        <div
          key={idx}
          className={`plx layer ${l.cls}`}
          data-depth={String(l.depth)}
          data-rotate={String(l.rotate || 0)}
          style={l.style}
        />
      ))}
      {children}
    </div>
  );
}


