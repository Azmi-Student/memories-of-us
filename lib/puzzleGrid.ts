export interface PuzzleTile {
  id: string;
  row: number;
  col: number;
  cx: number;
  cy: number;
  d: string;
}

export interface DetachedOffset {
  dx: number;
  dy: number;
  rot: number;
}

export interface HeroPuzzleData {
  width: number;
  height: number;
  outlineD: string;
  tiles: PuzzleTile[];
}

interface Pt {
  x: number;
  y: number;
}

function fmt(n: number): string {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

/**
 * Clean symmetric round-knob jigsaw seam between arbitrary points p0 -> p1.
 * Scales knob depth smoothly for shorter outer segments to prevent collisions.
 */
function classicJigsawEdge(
  p0: Pt,
  p1: Pt,
  dir: 1 | -1,
  reverse: boolean
): string {
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * dir;
  const ny = (dx / len) * dir;
  const kScale = Math.min(1, len / 108);
  const d = 18.5 * kScale;
  const halfLen = len * 0.5;
  const sh = Math.min(24 * kScale, halfLen * 0.58);
  const nk = 10 * kScale;
  const bw = 20 * kScale;

  const pt = (along: number, normal: number): string => {
    const u = (halfLen + along) / len;
    return `${fmt(p0.x + dx * u + nx * normal)} ${fmt(
      p0.y + dy * u + ny * normal
    )}`;
  };

  const segs: Array<[string, string, string]> = [
    [pt(-sh, 0), pt(-sh, 0), pt(-sh, 0)],
    [pt(-sh + 8 * kScale, 0), pt(-nk - 2 * kScale, -d * 0.16), pt(-nk, d * 0.25)],
    [pt(-bw + 2 * kScale, d * 0.68), pt(-bw, d), pt(0, d)],
    [pt(bw, d), pt(bw - 2 * kScale, d * 0.68), pt(nk, d * 0.25)],
    [pt(nk + 2 * kScale, -d * 0.16), pt(sh - 8 * kScale, 0), pt(sh, 0)],
  ];

  if (!reverse) {
    return [
      `L ${pt(-sh, 0)}`,
      `C ${segs[1][0]}, ${segs[1][1]}, ${segs[1][2]}`,
      `C ${segs[2][0]}, ${segs[2][1]}, ${segs[2][2]}`,
      `C ${segs[3][0]}, ${segs[3][1]}, ${segs[3][2]}`,
      `C ${segs[4][0]}, ${segs[4][1]}, ${segs[4][2]}`,
      `L ${fmt(p1.x)} ${fmt(p1.y)}`,
    ].join(" ");
  }

  return [
    `L ${pt(sh, 0)}`,
    `C ${segs[4][1]}, ${segs[4][0]}, ${segs[3][2]}`,
    `C ${segs[3][1]}, ${segs[3][0]}, ${segs[2][2]}`,
    `C ${segs[2][1]}, ${segs[2][0]}, ${segs[1][2]}`,
    `C ${segs[1][1]}, ${segs[1][0]}, ${segs[0][2]}`,
    `L ${fmt(p0.x)} ${fmt(p0.y)}`,
  ].join(" ");
}

function buildHeroPuzzle(): HeroPuzzleData {
  const W = 360;
  const H = 450;
  const R = 22;

  // Hand-cut boundary nodes (slightly organic instead of a rigid 1/3 grid)
  const T1: Pt = { x: 118, y: 0 };
  const T2: Pt = { x: 242, y: 0 };
  const B1: Pt = { x: 124, y: 450 };
  const B2: Pt = { x: 238, y: 450 };
  const L1: Pt = { x: 0, y: 148 };
  const L2: Pt = { x: 0, y: 304 };
  const R1: Pt = { x: 360, y: 140 };
  const R2: Pt = { x: 360, y: 298 };

  // Interior junctions framing both star charms cleanly inside center tile 1-1
  const A: Pt = { x: 114, y: 146 };
  const B: Pt = { x: 246, y: 138 };
  const C: Pt = { x: 240, y: 304 };
  const D: Pt = { x: 122, y: 312 };

  const outlineD = [
    `M 0 ${R}`,
    `A ${R} ${R} 0 0 1 ${R} 0`,
    `L ${W - R} 0`,
    `A ${R} ${R} 0 0 1 ${W} ${R}`,
    `L ${W} ${H - R}`,
    `A ${R} ${R} 0 0 1 ${W - R} ${H}`,
    `L ${R} ${H}`,
    `A ${R} ${R} 0 0 1 0 ${H - R}`,
    "Z",
  ].join(" ");

  const tiles: PuzzleTile[] = [
    // Row 0
    {
      id: "0-0",
      row: 0,
      col: 0,
      cx: 60,
      cy: 76,
      d: [
        `M 0 ${R}`,
        `A ${R} ${R} 0 0 1 ${R} 0`,
        `L ${fmt(T1.x)} ${fmt(T1.y)}`,
        classicJigsawEdge(T1, A, -1, false),
        classicJigsawEdge(L1, A, 1, true),
        `L 0 ${R}`,
        "Z",
      ].join(" "),
    },
    {
      id: "0-1",
      row: 0,
      col: 1,
      cx: 180,
      cy: 74,
      d: [
        `M ${fmt(T1.x)} ${fmt(T1.y)}`,
        `L ${fmt(T2.x)} ${fmt(T2.y)}`,
        classicJigsawEdge(T2, B, 1, false),
        classicJigsawEdge(A, B, -1, true),
        classicJigsawEdge(T1, A, -1, true),
        "Z",
      ].join(" "),
    },
    {
      id: "0-2",
      row: 0,
      col: 2,
      cx: 302,
      cy: 72,
      d: [
        `M ${fmt(T2.x)} ${fmt(T2.y)}`,
        `L ${W - R} 0`,
        `A ${R} ${R} 0 0 1 ${W} ${R}`,
        `L ${fmt(R1.x)} ${fmt(R1.y)}`,
        classicJigsawEdge(B, R1, -1, true),
        classicJigsawEdge(T2, B, 1, true),
        "Z",
      ].join(" "),
    },
    // Row 1
    {
      id: "1-0",
      row: 1,
      col: 0,
      cx: 60,
      cy: 226,
      d: [
        `M ${fmt(L1.x)} ${fmt(L1.y)}`,
        classicJigsawEdge(L1, A, 1, false),
        classicJigsawEdge(A, D, 1, false),
        classicJigsawEdge(L2, D, -1, true),
        `L ${fmt(L1.x)} ${fmt(L1.y)}`,
        "Z",
      ].join(" "),
    },
    {
      id: "1-1",
      row: 1,
      col: 1,
      cx: 180,
      cy: 225,
      d: [
        `M ${fmt(A.x)} ${fmt(A.y)}`,
        classicJigsawEdge(A, B, -1, false),
        classicJigsawEdge(B, C, -1, false),
        classicJigsawEdge(D, C, 1, true),
        classicJigsawEdge(A, D, 1, true),
        "Z",
      ].join(" "),
    },
    {
      id: "1-2",
      row: 1,
      col: 2,
      cx: 302,
      cy: 220,
      d: [
        `M ${fmt(B.x)} ${fmt(B.y)}`,
        classicJigsawEdge(B, R1, -1, false),
        `L ${fmt(R2.x)} ${fmt(R2.y)}`,
        classicJigsawEdge(C, R2, 1, true),
        classicJigsawEdge(B, C, -1, true),
        "Z",
      ].join(" "),
    },
    // Row 2
    {
      id: "2-0",
      row: 2,
      col: 0,
      cx: 62,
      cy: 380,
      d: [
        `M ${fmt(L2.x)} ${fmt(L2.y)}`,
        classicJigsawEdge(L2, D, -1, false),
        classicJigsawEdge(D, B1, 1, false),
        `L ${R} ${H}`,
        `A ${R} ${R} 0 0 1 0 ${H - R}`,
        `L ${fmt(L2.x)} ${fmt(L2.y)}`,
        "Z",
      ].join(" "),
    },
    {
      id: "2-1",
      row: 2,
      col: 1,
      cx: 180,
      cy: 380,
      d: [
        `M ${fmt(D.x)} ${fmt(D.y)}`,
        classicJigsawEdge(D, C, 1, false),
        classicJigsawEdge(C, B2, -1, false),
        `L ${fmt(B1.x)} ${fmt(B1.y)}`,
        classicJigsawEdge(D, B1, 1, true),
        "Z",
      ].join(" "),
    },
    {
      id: "2-2",
      row: 2,
      col: 2,
      cx: 300,
      cy: 376,
      d: [
        `M ${fmt(C.x)} ${fmt(C.y)}`,
        classicJigsawEdge(C, R2, 1, false),
        `L ${W} ${H - R}`,
        `A ${R} ${R} 0 0 1 ${W - R} ${H}`,
        `L ${fmt(B2.x)} ${fmt(B2.y)}`,
        classicJigsawEdge(C, B2, -1, true),
        "Z",
      ].join(" "),
    },
  ];

  return { width: W, height: H, outlineD, tiles };
}

export const HERO_PUZZLE = buildHeroPuzzle();
