import { useRef, useState, type PointerEvent } from "react";

const RICKROLL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
const SIZE = 56; // px, every shape
const FLEE_RADIUS = 120; // px from the square's centre that makes it run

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
          <svg width={SIZE} height={SIZE} viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#b23a2f" /></svg>
        </button>

        <button aria-label="Summon the gnome" onClick={() => setGnome(true)} className={shapeButton} style={{ left: "37.5%", top: "50%" }}>
          <svg width={SIZE} height={SIZE} viewBox="0 0 56 56">
            <polygon fill="#d9a82e" points="28,2 34.5,19.5 53,20 38.5,31.5 43.5,50 28,39.5 12.5,50 17.5,31.5 3,20 21.5,19.5" />
          </svg>
        </button>

        {/* ponytail: unclickable by design. Pointer, touch and keyboard all just make it run. */}
        <button
          aria-label="Catch me if you can"
          onPointerDown={(e) => flee(...(pointerPct(e).slice(0, 2) as [number, number]))}
          onClick={(e) => { e.preventDefault(); flee(square.x, square.y); }}
          className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-[left,top] duration-200 ease-out"
          style={{ left: `${square.x}%`, top: `${square.y}%` }}
        >
          <svg width={SIZE} height={SIZE} viewBox="0 0 56 56"><rect x="4" y="4" width="48" height="48" fill="#3f7a4f" /></svg>
        </button>

        <a href={RICKROLL} target="_blank" rel="noreferrer" aria-label="A surprise" className={shapeButton} style={{ left: "87.5%", top: "50%" }}>
          <svg width={SIZE} height={SIZE} viewBox="0 0 56 56"><polygon fill="#6b3f8f" points="28,1 55,28 28,55 1,28" /></svg>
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
