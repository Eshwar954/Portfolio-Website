import React from "react";
import "./Sticker.css";

export default function Sticker({ type = "star", size = 18, className = "" }) {
  return (
    <span
      className={["sticker", `s-${type}`, className].join(" ").trim()}
      style={{ width: size, height: size }}
      aria-hidden
    />
  );
}


