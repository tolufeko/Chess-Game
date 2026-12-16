import { GLYPHS } from '../chess/types';
import type { Board, Coord, Move } from '../chess/types';
import './ChessBoard.css';

type Props = {
  board: Board;
  selected: Coord | null;
  lastMove: Move | null;
  onSquareClick: (coord: Coord) => void;
};

const same = (a: Coord | null | undefined, b: Coord) =>
  !!a && a.row === b.row && a.col === b.col;

export function ChessBoard({ board, selected, lastMove, onSquareClick }: Props) {
  return (
    <div className="board">
      {board.map((rowSquares, row) =>
        rowSquares.map((piece, col) => {
          const coord = { row, col };
          const classes = [
            'square',
            (row + col) % 2 === 0 ? 'light' : 'dark',
            same(selected, coord) && 'selected',
            (same(lastMove?.from, coord) || same(lastMove?.to, coord)) && 'last-move',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button key={`${row}-${col}`} className={classes} onClick={() => onSquareClick(coord)}>
              {piece && <span className={`piece ${piece.color}`}>{GLYPHS[piece.color][piece.type]}</span>}
            </button>
          );
        })
      )}
    </div>
  );
}