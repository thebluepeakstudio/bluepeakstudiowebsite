import { useEffect, useRef } from "react";

/** Dotted revolving globe used behind the About story headline (from design). */
export default function StoryGlobe({ className = "", style }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.getContext) return undefined;

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const radius = w * 0.42;
    const tilt = 0.36;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);
    const roll = -0.46;
    const cosRoll = Math.cos(roll);
    const sinRoll = Math.sin(roll);

    const points = [];
    for (let lat = -72; lat <= 72; lat += 14.4) {
      const phi = (lat * Math.PI) / 180;
      const rRing = Math.cos(phi);
      const count = Math.max(14, Math.round(52 * rRing));
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2;
        points.push({
          x: rRing * Math.cos(theta),
          y: Math.sin(phi),
          z: rRing * Math.sin(theta),
          size: Math.abs(lat) < 1 ? 1.9 : 1.4,
        });
      }
    }
    for (let lon = 0; lon < 180; lon += 18) {
      const theta = (lon * Math.PI) / 180;
      for (let i = 0; i < 40; i++) {
        const phi = (i / 40) * Math.PI * 2;
        points.push({
          x: Math.cos(phi) * Math.cos(theta),
          y: Math.sin(phi),
          z: Math.cos(phi) * Math.sin(theta),
          size: 1.3,
        });
      }
    }

    let angle = 0;
    let raf = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderGlobe = () => {
      ctx.clearRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 1.12);
      glow.addColorStop(0, "rgba(92, 225, 255, 0.14)");
      glow.addColorStop(0.6, "rgba(29, 182, 242, 0.05)");
      glow.addColorStop(1, "rgba(29, 43, 140, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.fill();

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ty = p.y * cosTilt - rz * sinTilt;
        const tz = p.y * sinTilt + rz * cosTilt;
        const fx = rx * cosRoll - ty * sinRoll;
        const fy = rx * sinRoll + ty * cosRoll;

        const depth = (tz + 1) * 0.5;
        if (depth < 0.08) continue;

        const px = cx + fx * radius;
        const py = cy - fy * radius;
        const alpha = 0.08 + depth * 0.54;
        const dotR = p.size * (0.65 + depth * 0.55);

        ctx.fillStyle = `rgba(92, 225, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    renderGlobe();
    if (reducedMotion) return undefined;

    const tick = () => {
      angle += 0.002;
      renderGlobe();
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !raf) {
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={600}
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 ${className}`}
      style={style || { width: 560, height: 560, left: -120, bottom: -165 }}
    />
  );
}
