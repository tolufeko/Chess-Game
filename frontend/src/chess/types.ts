export type Color = 'w' | 'b';
export type PieceType = 'K' | 'Q' | 'R' | 'B' | 'N' | 'P';
export type Piece = { color: Color; type: PieceType };
export type Square = Piece | null;

/** board[row][col] — row 0 is rank 8 (black's back rank), col 0 is the a-file */
export type Board = Square[][];

export type Coord = { row: number; col: number };
export type Move = { from: Coord; to: Coord };

const BACK_RANK: PieceType[] = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];

export function initialBoard(): Board {
  const emptyRow = (): Square[] => Array(8).fill(null);
  return [
    BACK_RANK.map((type): Piece => ({ color: 'b', type })),
    BACK_RANK.map((): Piece => ({ color: 'b', type: 'P' })),
    emptyRow(),
    emptyRow(),
    emptyRow(),
    emptyRow(),
    BACK_RANK.map((): Piece => ({ color: 'w', type: 'P' })),
    BACK_RANK.map((type): Piece => ({ color: 'w', type })),
  ];
}

/** (6, 4) -> "e2" — handy for move lists and for talking to the backend */
export function toSquareName({ row, col }: Coord): string {
  return 'abcdefgh'[col] + (8 - row);
}

/**
 * Applies a move with NO legality checking (that's the next step — either
 * in the C# backend or with a library like chess.js).
 * Pawns reaching the last rank auto-promote to a queen.
 */
export function applyMove(board: Board, { from, to }: Move): Board {
  const next = board.map((r) => [...r]);
  const piece = next[from.row][from.col];
  if (!piece) return board;

  next[from.row][from.col] = null;
  const promotes = piece.type === 'P' && (to.row === 0 || to.row === 7);
  next[to.row][to.col] = promotes ? { ...piece, type: 'Q' } : piece;
  return next;
}

export const GLYPHS: Record<Color, Record<PieceType, string>> = {
  w: { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙' },
  b: { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' },
};