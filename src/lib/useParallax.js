import { useEffect, useRef } from "react";

/**
 * useParallax
 * Applies parallax transform to children matching selector within the ref element.
 * Each child can set data-depth (e.g. 0.02) and data-rotate (deg multiplier).
 */
export default function useParallax({ selector = "[data-depth]", strength = 1, hover = true, scroll = true } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = ref.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll(selector));
    if (!items.length) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let sx = 0;
    let sy = 0;
    let tx = 0;
    let ty = 0;
    let scrollY = window.scrollY;
    let raf = 0;

    const onMove = (e) => {
      tx = e.clientX / width - 0.5;
      ty = e.clientY / height - 0.5;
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
      sx += (tx - sx) * 0.08;
      sy += (ty - sy) * 0.08;

      items.forEach((el) => {
        const depth = parseFloat(el.dataset.depth || "0.05") * strength;
        const rot = parseFloat(el.dataset.rotate || "0");
        const offset = scroll ? scrollY * depth : 0;
        const x = hover ? sx * depth * 100 : 0;
        const y = (hover ? sy * depth * 100 : 0) + offset;
        const r = (sx - sy) * rot;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg)`;
      });

      raf = 0;
      if (Math.abs(tx - sx) > 0.001 || Math.abs(ty - sy) > 0.001) {
        raf = requestAnimationFrame(update);
      }
    };

    if (hover) window.addEventListener("mousemove", onMove, { passive: true });
    if (scroll) window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    if (scroll) {
      raf = requestAnimationFrame(update);
    }

    return () => {
      if (hover) window.removeEventListener("mousemove", onMove);
      if (scroll) window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [selector, strength, hover, scroll]);

  return ref;
}
