export const COLS = 10;
export const ROWS = 20;

export type PieceType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";

export type Cell = PieceType | null;

export type Board = Cell[][];

export type ActivePiece = {
  type: PieceType;
  rotation: number;
  x: number;
  y: number;
};

export const PIECE_TYPES: PieceType[] = ["I", "O", "T", "S", "Z", "J", "L"];

export const PIECE_SRC: Record<PieceType, string> = {
  I: "/tetris/veg-cucumber-slice.png",
  O: "/tetris/fruit-orange-slice.png",
  T: "/tetris/veg-cabbage-slice.png",
  S: "/tetris/fruit-kiwi-slice.png",
  Z: "/tetris/veg-tomato-slice.png",
  J: "/tetris/veg-beet-slice.png",
  L: "/tetris/fruit-lemon-slice.png",
};

export const PIECE_COLOR: Record<PieceType, string> = {
  I: "#b7c97a",
  O: "#f0a428",
  T: "#8d4f96",
  S: "#8fbf3c",
  Z: "#e24b38",
  J: "#b01d3a",
  L: "#efd04d",
};

// Each rotation is a list of [x, y] cells in a 4x4 box.
const SHAPES: Record<PieceType, number[][][]> = {
  I: [
    [
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
    ],
    [
      [2, 0],
      [2, 1],
      [2, 2],
      [2, 3],
    ],
    [
      [0, 2],
      [1, 2],
      [2, 2],
      [3, 2],
    ],
    [
      [1, 0],
      [1, 1],
      [1, 2],
      [1, 3],
    ],
  ],
  O: [
    [
      [1, 0],
      [2, 0],
      [1, 1],
      [2, 1],
    ],
    [
      [1, 0],
      [2, 0],
      [1, 1],
      [2, 1],
    ],
    [
      [1, 0],
      [2, 0],
      [1, 1],
      [2, 1],
    ],
    [
      [1, 0],
      [2, 0],
      [1, 1],
      [2, 1],
    ],
  ],
  T: [
    [
      [1, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ],
    [
      [1, 0],
      [1, 1],
      [2, 1],
      [1, 2],
    ],
    [
      [0, 1],
      [1, 1],
      [2, 1],
      [1, 2],
    ],
    [
      [1, 0],
      [0, 1],
      [1, 1],
      [1, 2],
    ],
  ],
  S: [
    [
      [1, 0],
      [2, 0],
      [0, 1],
      [1, 1],
    ],
    [
      [1, 0],
      [1, 1],
      [2, 1],
      [2, 2],
    ],
    [
      [1, 1],
      [2, 1],
      [0, 2],
      [1, 2],
    ],
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 2],
    ],
  ],
  Z: [
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [2, 1],
    ],
    [
      [2, 0],
      [1, 1],
      [2, 1],
      [1, 2],
    ],
    [
      [0, 1],
      [1, 1],
      [1, 2],
      [2, 2],
    ],
    [
      [1, 0],
      [0, 1],
      [1, 1],
      [0, 2],
    ],
  ],
  J: [
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ],
    [
      [1, 0],
      [2, 0],
      [1, 1],
      [1, 2],
    ],
    [
      [0, 1],
      [1, 1],
      [2, 1],
      [2, 2],
    ],
    [
      [1, 0],
      [1, 1],
      [0, 2],
      [1, 2],
    ],
  ],
  L: [
    [
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ],
    [
      [1, 0],
      [1, 1],
      [1, 2],
      [2, 2],
    ],
    [
      [0, 1],
      [1, 1],
      [2, 1],
      [0, 2],
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [1, 2],
    ],
  ],
};

export const createEmptyBoard = (): Board =>
  Array.from({ length: ROWS }, () => Array<Cell>(COLS).fill(null));

export const cellsOf = (piece: ActivePiece) =>
  SHAPES[piece.type][piece.rotation].map(([x, y]) => ({
    x: piece.x + x,
    y: piece.y + y,
  }));

export const collides = (board: Board, piece: ActivePiece) =>
  cellsOf(piece).some(({ x, y }) => {
    if (x < 0 || x >= COLS || y >= ROWS) return true;
    if (y < 0) return false;
    return board[y][x] !== null;
  });

export const spawnPiece = (type: PieceType): ActivePiece => ({
  type,
  rotation: 0,
  x: 3,
  y: type === "I" ? -1 : 0,
});

export const randomPieceType = (): PieceType =>
  PIECE_TYPES[Math.floor(Math.random() * PIECE_TYPES.length)];

export const mergePiece = (board: Board, piece: ActivePiece): Board => {
  const next = board.map((row) => [...row]);
  for (const { x, y } of cellsOf(piece)) {
    if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
      next[y][x] = piece.type;
    }
  }
  return next;
};

export const clearLines = (board: Board) => {
  const kept = board.filter((row) => row.some((cell) => cell === null));
  const cleared = ROWS - kept.length;
  const empty = Array.from({ length: cleared }, () => Array<Cell>(COLS).fill(null));
  return { board: [...empty, ...kept], cleared };
};

export const scoreForClear = (cleared: number, level: number) => {
  const table = [0, 100, 300, 500, 800];
  return (table[cleared] ?? 0) * level;
};

export const dropIntervalMs = (level: number) =>
  Math.max(120, 800 - (level - 1) * 70);

export const tryMove = (
  board: Board,
  piece: ActivePiece,
  dx: number,
  dy: number,
) => {
  const next = { ...piece, x: piece.x + dx, y: piece.y + dy };
  return collides(board, next) ? null : next;
};

export const tryRotate = (board: Board, piece: ActivePiece) => {
  const rotated = { ...piece, rotation: (piece.rotation + 1) % 4 };
  if (!collides(board, rotated)) return rotated;

  for (const kick of [-1, 1, -2, 2]) {
    const kicked = { ...rotated, x: rotated.x + kick };
    if (!collides(board, kicked)) return kicked;
  }

  return null;
};

export const hardDrop = (board: Board, piece: ActivePiece) => {
  let next = piece;
  let dropped = 0;
  while (true) {
    const moved = tryMove(board, next, 0, 1);
    if (!moved) break;
    next = moved;
    dropped += 1;
  }
  return { piece: next, dropped };
};

export const ghostPiece = (board: Board, piece: ActivePiece) =>
  hardDrop(board, piece).piece;
