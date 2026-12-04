import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as cn } from "./router-732psu8j.mjs";
const POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const MOTION = "(prefers-reduced-motion: no-preference)";
let io = null;
function observe(el) {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const t = e.target;
          t.style.setProperty("--tilt-delay", `${Math.min(i++, 6) * 70}ms`);
          t.classList.add("is-in");
          io?.unobserve(t);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
  }
  io.observe(el);
  return () => io?.unobserve(el);
}
function Tilt({ children, className, max = 6 }) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cleanups = [];
    if (matchMedia(MOTION).matches) {
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.92) {
        el.classList.add("tilt-reveal");
        cleanups.push(observe(el));
      }
      const press = (e) => {
        if (e.pointerType === "mouse") return;
        const r2 = el.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r2.left) / r2.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r2.top) / r2.height));
        el.style.setProperty("--rx", `${((py - 0.5) * max * 1.6).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((0.5 - px) * max * 1.6).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        el.classList.add("is-pressed");
      };
      const release = () => {
        if (!el.classList.contains("is-pressed")) return;
        el.classList.remove("is-pressed");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      };
      el.addEventListener("pointerdown", press);
      for (const t of ["pointerup", "pointercancel", "pointerleave"]) el.addEventListener(t, release);
      cleanups.push(() => {
        el.removeEventListener("pointerdown", press);
        for (const t of ["pointerup", "pointercancel", "pointerleave"]) el.removeEventListener(t, release);
      });
    }
    if (matchMedia(POINTER).matches) {
      let raf = 0;
      const set = (rx, ry, gx, gy) => {
        el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        el.style.setProperty("--gx", `${gx.toFixed(1)}%`);
        el.style.setProperty("--gy", `${gy.toFixed(1)}%`);
      };
      const move = (e) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.classList.add("is-tilting");
          set((0.5 - py) * max * 2, (px - 0.5) * max * 2, px * 100, py * 100);
        });
      };
      const leave = () => {
        cancelAnimationFrame(raf);
        el.classList.remove("is-tilting");
        set(0, 0, 50, 50);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("click", leave, { capture: true });
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("click", leave, { capture: true });
      });
    }
    return () => cleanups.forEach((c) => c());
  }, [max]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: cn("tilt", className), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tilt-inner", children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "tilt-glare" })
  ] }) });
}
export {
  Tilt as T
};
