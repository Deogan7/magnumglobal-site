"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/* Positions are percentages of the square stage, placed over the Earth
   photo (public/images/hero/globe.png). Edit names / add lanes here. */
const ORIGINS = [
  { name: "Canada", x: 41.9, y: 31 },
  { name: "USA", x: 34.5, y: 38.4 },
];

const EUROPE = { x: 77, y: 29 };

/* Asia sits over the horizon on this view of the Earth, so those lanes
   run off the edge of the globe: west across the Pacific from North
   America, and east from Europe. */
const ROUTES = [
  { name: "Southeast Asia", label: "Malaysia · Vietnam · Thailand", start: ORIGINS[1], x: 7.5, y: 47 },
  { name: "South Asia", label: "South Asia, via Europe", start: EUROPE, x: 94, y: 46 },
  { name: "Europe", label: "Europe", start: ORIGINS[0], ...EUROPE },
  { name: "Middle East", label: "Middle East", start: ORIGINS[0], x: 87.2, y: 38.4 },
  { name: "West Africa", label: "West Africa", start: ORIGINS[0], x: 77.7, y: 47.9 },
  { name: "East Africa", label: "East Africa", start: ORIGINS[0], x: 89, y: 56 },
  { name: "Central America", label: "Central America", start: ORIGINS[1], x: 35.8, y: 49.9 },
  { name: "South America", label: "South America", start: ORIGINS[1], x: 52.7, y: 64.1 },
];

/** A lane drawn as a curve bowing away from the centre of the globe. */
function lane(from: { x: number; y: number }, to: { x: number; y: number }) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  if (nx * (mx - 50) + ny * (my - 50) < 0) {
    nx = -nx;
    ny = -ny;
  }
  const lift = len * 0.28;
  return `M${from.x} ${from.y} Q${mx + nx * lift} ${my + ny * lift} ${to.x} ${to.y}`;
}

const MASK = "radial-gradient(circle closest-side, #000 82%, transparent 94%)";

const PATHS = ROUTES.map((r) => lane(r.start, r));

export default function Globe() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Step through the lanes until the visitor takes over
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % ROUTES.length), 3400);
    return () => clearInterval(id);
  }, [paused]);

  // The globe leans gently toward the cursor
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  const dest = ROUTES[active];
  const labelLeft = dest.x > 62;

  return (
    <div>
      <div
        className="relative mx-auto aspect-square w-full max-w-[640px]"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div
          ref={tiltRef}
          className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
        >
          {/* Atmosphere */}
          <div className="globe-atmosphere absolute inset-[10%] rounded-full" aria-hidden="true" />

          {/* Earth */}
          <div className="absolute inset-0 overflow-hidden" style={{ maskImage: MASK, WebkitMaskImage: MASK }}>
            <div
              className="absolute"
              style={{ left: "-17.5%", top: "4.7%", width: "135%", height: "90%" }}
            >
              <Image
                src="/images/hero/globe.png"
                alt="The Earth seen from space, centred on North America"
                fill
                priority
                sizes="(min-width: 1024px) 864px, 135vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Shipping lanes */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {PATHS.map((d, i) => (
              <path
                key={ROUTES[i].name}
                d={d}
                fill="none"
                vectorEffect="non-scaling-stroke"
                stroke={i === active ? "#F26B1D" : "#FFFFFF"}
                strokeOpacity={i === active ? 1 : 0.45}
                strokeWidth={i === active ? 2.5 : 1}
                strokeLinecap="round"
              />
            ))}
            <circle key={active} r="0.9" fill="#FFFFFF" className="globe-cargo">
              <animateMotion dur="2.4s" repeatCount="indefinite" path={PATHS[active]} />
            </circle>
            {ROUTES.map((r, i) => (
              <circle
                key={r.name}
                cx={r.x}
                cy={r.y}
                r={i === active ? 1.3 : 0.8}
                fill={i === active ? "#F26B1D" : "#FFFFFF"}
              />
            ))}
            {ORIGINS.map((o) => (
              <circle
                key={o.name}
                cx={o.x}
                cy={o.y}
                r="1.2"
                fill="#F26B1D"
                stroke="#FFFFFF"
                strokeWidth="0.45"
              />
            ))}
          </svg>

          {/* Pulse + labels */}
          <span
            key={`pulse-${active}`}
            className="globe-pulse pointer-events-none absolute h-3 w-3 rounded-full border-2 border-signal"
            style={{ left: `${dest.x}%`, top: `${dest.y}%` }}
            aria-hidden="true"
          />
          <span
            className={`pointer-events-none absolute -translate-y-1/2 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-[13px] font-semibold text-harbour shadow-lg shadow-black/30 ${
              labelLeft ? "-translate-x-full" : ""
            }`}
            style={{
              left: `calc(${dest.x}% + ${labelLeft ? -14 : 14}px)`,
              top: `${dest.y}%`,
            }}
          >
            {dest.label}
          </span>
          {ORIGINS.map((o, i) => (
            <span
              key={o.name}
              className="pointer-events-none absolute -translate-x-full text-[11px] font-bold uppercase tracking-wider text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]"
              style={{
                left: `calc(${o.x}% - 10px)`,
                top: `calc(${o.y}% + ${i === 0 ? -18 : 2}px)`,
              }}
            >
              {o.name}
            </span>
          ))}
        </div>
      </div>

      <div
        className="-mt-2 flex flex-wrap justify-center gap-2"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {ROUTES.map((r, i) => (
          <button
            key={r.name}
            type="button"
            aria-pressed={i === active}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => {
              setPaused(true);
              setActive(i);
            }}
            className={`rounded-md border px-3.5 py-2.5 text-[13px] font-medium transition-colors ${
              i === active
                ? "border-signal bg-signal text-harbour"
                : "border-white/25 text-white/85 hover:border-white hover:text-white"
            }`}
          >
            {r.name}
          </button>
        ))}
      </div>
    </div>
  );
}
