import { useEffect, useRef, useState } from "react";

// The gnome is drawn in a 200×340 box. Points we steer him by, in that box:
const SHOULDER = [136, 212];
const HAND_FROM_SHOULDER = [18, 56]; // arm hanging straight down
const CENTER = [100, 200];
const FEET = [100, 337];

// Timeline, seconds: swing in, fly (backflip), land, wave, run off.
const SWING = 1.6, FLY = 1.2, LAND = 0.3, WAVE = 1.8, RUN = 1.3;
const ARM_UP = -162; // arm pointing up along the rope

const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: number, b: number, s: number) => a + (b - a) * s;

const handLocal = (arm: number) => {
  const [x, y] = HAND_FROM_SHOULDER, a = rad(arm);
  return [SHOULDER[0] + x * Math.cos(a) - y * Math.sin(a), SHOULDER[1] + x * Math.sin(a) + y * Math.cos(a)];
};

// Where local point p lands when local `anchor` sits at world `at`, turned by rot° and scaled by k.
const toWorld = (p: number[], anchor: number[], at: number[], rot: number, k: number) => {
  const dx = (p[0] - anchor[0]) * k, dy = (p[1] - anchor[1]) * k, a = rad(rot);
  return [at[0] + dx * Math.cos(a) - dy * Math.sin(a), at[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};

const place = (anchor: number[], at: number[], rot: number, sx: number, sy = sx) =>
  `translate(${at[0]} ${at[1]}) rotate(${rot}) scale(${sx} ${sy}) translate(${-anchor[0]} ${-anchor[1]})`;

type Frame = { body: string; arm: number; rope?: number[] };

/** Pose of the gnome at time t in a W×H viewport, or null when he has left. */
function frame(t: number, W: number, H: number): Frame | null {
  const k = (0.42 * H) / 340;
  const pivot = [W / 2, 0];
  const L = 0.5 * H;
  // Pendulum: starts just above horizontal on the left, lets go at -37° while moving right.
  const angle = (u: number) => 100 * Math.cos(Math.PI * 0.62 * u);
  const handAt = (θ: number) => [pivot[0] - L * Math.sin(rad(θ)), L * Math.cos(rad(θ))];

  if (t < SWING) {
    const θ = angle(t / SWING), hand = handAt(θ);
    return { body: place(handLocal(ARM_UP), hand, θ, k), arm: ARM_UP, rope: [...pivot, ...hand] };
  }
  t -= SWING;

  const θ0 = angle(1), hand0 = handAt(θ0);
  const c0 = toWorld(CENTER, handLocal(ARM_UP), hand0, θ0, k);
  const feetX = W / 2;
  if (t < FLY) {
    const s = t / FLY;
    const cx = lerp(c0[0], feetX, s);
    const cy = lerp(c0[1], H - k * (FEET[1] - CENTER[1]), s) - 0.35 * H * 4 * s * (1 - s);
    const r = Math.min(1, s / 0.33); // rope pulls back up
    const rope = r < 1 ? [...pivot, lerp(hand0[0], pivot[0], r), lerp(hand0[1], pivot[1], r)] : undefined;
    return { body: place(CENTER, [cx, cy], lerp(θ0, -360, s), k), arm: lerp(ARM_UP, 0, s), rope };
  }
  t -= FLY;

  if (t < LAND) {
    const squash = 1 - 0.12 * Math.sin((Math.PI * t) / LAND);
    return { body: place(FEET, [feetX, H], 0, k, k * squash), arm: 0 };
  }
  t -= LAND;

  if (t < WAVE) {
    const s = t / WAVE;
    const arm = s < 0.12 ? (-130 * s) / 0.12 : -130 + 20 * Math.sin(2 * Math.PI * 2.5 * s);
    return { body: place(FEET, [feetX, H], 0, k), arm };
  }
  t -= WAVE;

  if (t < RUN) {
    const s = t / RUN;
    const x = feetX + (W / 2 + 200 * k) * s ** 1.5;
    const hop = -k * 14 * Math.abs(Math.sin(2 * Math.PI * 4 * s));
    return { body: place(FEET, [x, H + hop], 8, k), arm: 0 };
  }
  return null;
}

export default function Gnome({ onDone }: { onDone: () => void }) {
  const [size] = useState(() => [window.innerWidth, window.innerHeight]);
  const [pose, setPose] = useState<Frame | null>(() => frame(0, size[0], size[1]));
  const done = useRef(onDone); // parent re-renders must not restart the animation
  done.current = onDone;

  useEffect(() => {
    const start = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const f = frame((now - start) / 1000, size[0], size[1]);
      if (!f) return done.current();
      setPose(f);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [size]);

  if (!pose) return null;
  return (
    <svg className="pointer-events-none fixed inset-0 z-50" width={size[0]} height={size[1]} aria-hidden>
      {pose.rope && (
        <line x1={pose.rope[0]} y1={pose.rope[1]} x2={pose.rope[2]} y2={pose.rope[3]} stroke="#8a6a3f" strokeWidth={5} strokeLinecap="round" />
      )}
      <g transform={pose.body}>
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
        {/* face, beard, hat */}
        <circle cx="100" cy="150" r="30" fill="#f2c6a0" />
        <path d="M58 148 Q58 236 100 262 Q142 236 142 148 Q122 174 100 170 Q78 174 58 148 Z" fill="#f7f3ea" stroke="#d8cfbf" />
        <circle cx="87" cy="143" r="3.5" fill="#1c1a17" />
        <circle cx="113" cy="143" r="3.5" fill="#1c1a17" />
        <circle cx="100" cy="156" r="11" fill="#e58f7a" />
        <path d="M100 4 Q118 70 164 130 L36 130 Q82 70 100 4 Z" fill="#b8322a" />
        <ellipse cx="100" cy="130" rx="66" ry="10" fill="#9e2a23" />
        {/* rope / waving arm, on top so the hand shows; turns at the shoulder */}
        <g transform={`rotate(${pose.arm} ${SHOULDER[0]} ${SHOULDER[1]})`}>
          <path d="M136 212 L152 262" stroke="#2f4f7a" strokeWidth="18" strokeLinecap="round" />
          <circle cx="154" cy="268" r="10" fill="#f2c6a0" />
        </g>
      </g>
    </svg>
  );
}
