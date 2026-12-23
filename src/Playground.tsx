import { useRef, useState, type PointerEvent } from "react";

const RICKROLL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
const SIZE = 56; // px, every shape
const FLEE_RADIUS = 120; // px from the square's centre that makes it run

// Blend a #rrggbb colour toward white (t > 0) or black (t < 0).
const shade = (hex: string, t: number) =>
  "#" + [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(t > 0 ? c + (255 - c) * t : c * (1 + t)).toString(16).padStart(2, "0");
  }).join("");

type Paint = { fill: string; stroke: string; strokeWidth: number; strokeLinejoin: "round" };

/** A shape filled with a light-to-deep gradient of `color`, edged in a darker gradient of it. */
function Gem({ id, color, children }: { id: string; color: string; children: (paint: Paint) => JSX.Element }) {
  return (
    <svg width={SIZE} height={SIZE} viewBox="0 0 56 56">
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(color, 0.45)} />
          <stop offset="0.55" stopColor={color} />
          <stop offset="1" stopColor={shade(color, -0.25)} />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(color, -0.15)} />
          <stop offset="1" stopColor={shade(color, -0.55)} />
        </linearGradient>
      </defs>
      {children({ fill: `url(#${id}-fill)`, stroke: `url(#${id}-edge)`, strokeWidth: 3.5, strokeLinejoin: "round" })}
    </svg>
  );
}

const shapeButton =
  "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink";

export default function Playground() {
  const box = useRef<HTMLDivElement>(null);
  const [square, setSquare] = useState({ x: 62.5, y: 50 }); // % of the box
  const [gnome, setGnome] = useState(false);

  const spin = () => {
    const root = document.getElementById("root")!;
    if (root.getAnimations().length) return;
    root.animate([{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], {
      duration: 1400,
      easing: "cubic-bezier(.65,0,.35,1)",
    });
  };

  // Jump to whichever of a few random spots is farthest from the pointer.
  const flee = (px: number, py: number) => {
    const r = box.current!.getBoundingClientRect();
    const mx = (SIZE / r.width) * 100;
    const my = (SIZE / r.height) * 100;
    let best = square;
    let bestD = -1;
    for (let i = 0; i < 12; i++) {
      const c = { x: mx + Math.random() * (100 - 2 * mx), y: my + Math.random() * (100 - 2 * my) };
      const d = Math.hypot(((c.x - px) / 100) * r.width, ((c.y - py) / 100) * r.height);
      if (d > bestD) [best, bestD] = [c, d];
    }
    setSquare(best);
  };

  const pointerPct = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100, r] as const;
  };

  const onMove = (e: PointerEvent) => {
    const [px, py, r] = pointerPct(e);
    const d = Math.hypot(((square.x - px) / 100) * r.width, ((square.y - py) / 100) * r.height);
    if (d < FLEE_RADIUS) flee(px, py);
  };

  return (
    <>
      <div ref={box} onPointerMove={onMove} className="relative h-48 select-none">
        <button aria-label="Spin the page" onClick={spin} className={shapeButton} style={{ left: "12.5%", top: "50%" }}>
          <Gem id="red" color="#b23a2f">{(p) => <circle cx="28" cy="28" r="24" {...p} />}</Gem>
        </button>

        <button aria-label="Summon the gnome" onClick={() => setGnome(true)} className={shapeButton} style={{ left: "37.5%", top: "50%" }}>
          <Gem id="yellow" color="#d9a82e">
            {(p) => <polygon points="28,3 34.5,20 52,20.5 38.5,31.5 43,49 28,39 13,49 17.5,31.5 4,20.5 21.5,20" {...p} />}
          </Gem>
        </button>

        {/* ponytail: unclickable by design. Pointer, touch and keyboard all just make it run. */}
        <button
          aria-label="Catch me if you can"
          onPointerDown={(e) => flee(...(pointerPct(e).slice(0, 2) as [number, number]))}
          onClick={(e) => { e.preventDefault(); flee(square.x, square.y); }}
          className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-[left,top] duration-200 ease-out"
          style={{ left: `${square.x}%`, top: `${square.y}%` }}
        >
          <Gem id="green" color="#3f7a4f">{(p) => <rect x="5" y="5" width="46" height="46" rx="2" {...p} />}</Gem>
        </button>

        <a href={RICKROLL} target="_blank" rel="noreferrer" aria-label="A surprise" className={shapeButton} style={{ left: "87.5%", top: "50%" }}>
          <Gem id="purple" color="#6b3f8f">{(p) => <polygon points="28,3 53,28 28,53 3,28" {...p} />}</Gem>
        </a>
      </div>

      {gnome && (
        <div className="gnome-track" aria-hidden>
          <svg className="gnome" viewBox="0 0 200 340" onAnimationEnd={(e) => e.animationName === "gnome-walk" && setGnome(false)}>
            <g className="gnome-body">
              {/* boots and legs */}
              <rect x="72" y="292" width="18" height="30" fill="#5a4632" />
              <rect x="110" y="292" width="18" height="30" fill="#5a4632" />
              <ellipse cx="76" cy="326" rx="24" ry="11" fill="#2e2219" />
              <ellipse cx="124" cy="326" rx="24" ry="11" fill="#2e2219" />
              {/* tunic and belt */}
              <path d="M64 198 L46 300 L154 300 L136 198 Z" fill="#2f4f7a" />
              <rect x="48" y="268" width="104" height="12" fill="#3a2a1c" />
              <rect x="92" y="266" width="16" height="16" fill="none" stroke="#d9a82e" strokeWidth="3" />
              {/* still arm */}
              <path d="M64 212 L48 262" stroke="#2f4f7a" strokeWidth="18" strokeLinecap="round" />
              <circle cx="46" cy="268" r="10" fill="#f2c6a0" />
              {/* waving arm, pivots at the shoulder (136,212) */}
              <g className="gnome-arm">
                <path d="M136 212 L152 262" stroke="#2f4f7a" strokeWidth="18" strokeLinecap="round" />
                <circle cx="154" cy="268" r="10" fill="#f2c6a0" />
              </g>
              {/* face, beard, hat */}
              <circle cx="100" cy="150" r="30" fill="#f2c6a0" />
              <path d="M58 148 Q58 236 100 262 Q142 236 142 148 Q122 174 100 170 Q78 174 58 148 Z" fill="#f7f3ea" stroke="#d8cfbf" />
              <circle cx="87" cy="143" r="3.5" fill="#1c1a17" />
              <circle cx="113" cy="143" r="3.5" fill="#1c1a17" />
              <circle cx="100" cy="156" r="11" fill="#e58f7a" />
              <path d="M100 4 Q118 70 164 130 L36 130 Q82 70 100 4 Z" fill="#b8322a" />
              <ellipse cx="100" cy="130" rx="66" ry="10" fill="#9e2a23" />
            </g>
          </svg>
        </div>
      )}
    </>
  );
}
