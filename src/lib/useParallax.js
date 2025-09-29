import { useEffect, useRef } from "react";

/**
 * useParallax
 * Applies parallax transform to children matching selector within the ref element.
 * Each child can set data-depth (e.g. 0.02) and data-rotate (deg multiplier).
 */
export default function useParallax({ selector = "[data-depth]", strength = 1, hover = true, scroll = true } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll(selector));
    if (!items.length) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let sx = 0, sy = 0; // smoothed cursor
    let tx = 0, ty = 0; // target cursor
    let scrollY = window.scrollY;
    let raf = 0;
    // idle drift
    let t = 0;

    const onMove = (e) => {
      const x = e.clientX / width - 0.5;
      const y = e.clientY / height - 0.5;
      tx = x; ty = y;
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
    };

    const update = () => {
      // simple smoothing
      sx += (tx - sx) * 0.08;
      sy += (ty - sy) * 0.08;
      t += 0.006; // idle time

      items.forEach((el) => {
        const depth = parseFloat(el.dataset.depth || "0.05") * strength;
        const rot = parseFloat(el.dataset.rotate || "0");
        const offset = (scrollY * depth) * (scroll ? 1 : 0);
        const driftX = Math.sin(t + depth * 10) * 8 * depth;
        const driftY = Math.cos(t * 0.9 + depth * 8) * 8 * depth;
        const x = sx * depth * 100 * (hover ? 1 : 0) + driftX;
        const y = sy * depth * 100 * (hover ? 1 : 0) + offset + driftY;
        const r = (sx - sy) * rot;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg)`;
      });

      raf = 0;
      // if still moving, keep animating
      if (Math.abs(tx - sx) > 0.001 || Math.abs(ty - sy) > 0.001 || true) raf = requestAnimationFrame(update);
    };

    if (hover) window.addEventListener("mousemove", onMove, { passive: true });
    if (scroll) window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (hover) window.removeEventListener("mousemove", onMove);
      if (scroll) window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [selector, strength, hover, scroll]);

  return ref;
}


