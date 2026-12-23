import { useMemo, useState } from "react";
import { Chess, type Square } from "chess.js";

// White to move, mate in two. Unique key: 1. Rxf7+ (verified with a brute-force search).
const START = "6rk/5p1p/5R2/4B3/8/8/7P/7K w - - 0 1";
const FILES = "abcdefgh";
// U+FE0E asks for the plain text glyph: iOS otherwise draws ♟ as a colour emoji.
const GLYPH: Record<string, string> = { k: "♚\uFE0E", q: "♛\uFE0E", r: "♜\uFE0E", b: "♝\uFE0E", n: "♞\uFE0E", p: "♟\uFE0E" };

const hasMateInOne = (g: Chess) =>
  g.moves().some((m) => { g.move(m); const mate = g.isCheckmate(); g.undo(); return mate; });

// True if every Black reply in position g still allows mate in one.
const forcesMate = (g: Chess) =>
  g.moves().length > 0 && g.moves().every((m) => { g.move(m); const ok = hasMateInOne(g); g.undo(); return ok; });

export default function ChessPuzzle() {
  const [fen, setFen] = useState(START);
  const [selected, setSelected] = useState<Square | null>(null);
  const [last, setLast] = useState<[string, string] | null>(null);
  const [status, setStatus] = useState("White to move. Mate in two.");
  const [busy, setBusy] = useState(false);

  const game = useMemo(() => new Chess(fen), [fen]);
  const board = useMemo(() => game.board(), [game]);
  const targets = useMemo(
    () => new Set(selected ? game.moves({ square: selected, verbose: true }).map((m) => m.to) : []),
    [game, selected],
  );
  const solved = game.isCheckmate();

  const reset = (msg = "White to move. Mate in two.") => {
    setFen(START); setSelected(null); setLast(null); setStatus(msg); setBusy(false);
  };

  const play = (from: Square, to: Square) => {
    const g = new Chess(fen);
    const move = g.move({ from, to, promotion: "q" });
    setSelected(null);
    setLast([from, to]);
    setFen(g.fen());

    if (g.isCheckmate()) return setStatus("Checkmate. Well played.");
    if (fen !== START || !forcesMate(g)) {
      setBusy(true);
      setStatus(`${move.san} is not ${fen === START ? "the key" : "mate"}. Try again.`);
      return setTimeout(() => reset(), 1200);
    }
    setBusy(true);
    setStatus(`${move.san}. Black replies…`);
    setTimeout(() => {
      const replies = g.moves({ verbose: true });
      const reply = g.move(replies[Math.floor(Math.random() * replies.length)]);
      setLast([reply.from, reply.to]);
      setFen(g.fen());
      setStatus(`…${reply.san}. Now finish it.`);
      setBusy(false);
    }, 500);
  };

  const click = (sq: Square) => {
    if (busy || solved) return;
    if (selected && targets.has(sq)) return play(selected, sq);
    const piece = game.get(sq);
    setSelected(piece?.color === "w" && sq !== selected ? sq : null);
  };

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,26rem)_1fr] md:items-end">
      <div className="grid touch-manipulation grid-cols-8 border border-ink">
        {board.flatMap((row, r) =>
          row.map((piece, f) => {
            const sq = `${FILES[f]}${8 - r}` as Square;
            const dark = (r + f) % 2 === 1;
            const hl = sq === selected || last?.includes(sq);
            return (
              <button
                key={sq}
                aria-label={piece ? `${piece.color === "w" ? "White" : "Black"} ${piece.type} on ${sq}` : sq}
                onClick={() => click(sq)}
                className={`relative flex aspect-square items-center justify-center text-[min(8vw,2.6rem)] leading-none
                  ${dark ? "bg-[#cfc3ad]" : "bg-[#efe7d8]"} ${hl ? "!bg-[#d9b98a]" : ""}
                  ${piece?.color === "w" || targets.has(sq) ? "cursor-pointer" : "cursor-default"}`}
              >
                {piece && (
                  <span
                    className={piece.color === "w" ? "text-[#fbf8f2]" : "text-ink"}
                    style={piece.color === "w" ? { WebkitTextStroke: "1px #1c1a17" } : undefined}
                  >
                    {GLYPH[piece.type]}
                  </span>
                )}
                {targets.has(sq) && <span className="absolute h-2.5 w-2.5 rounded-full bg-ink/40" />}
              </button>
            );
          }),
        )}
      </div>
      <div>
        <p aria-live="polite">{status}</p>
        <button onClick={() => reset()} className="label link mt-6 cursor-pointer">Reset the board</button>
      </div>
    </div>
  );
}
