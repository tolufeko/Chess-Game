import { useState } from 'react';
import { ChessBoard } from './components/ChessBoard';
import { applyMove, initialBoard, toSquareName } from './chess/types';
import type { Board, Color, Coord, Move } from './chess/types';
import './App.css';

function App() {
  const [board, setBoard] = useState<Board>(initialBoard);
  const [turn, setTurn] = useState<Color>('w');
  const [selected, setSelected] = useState<Coord | null>(null);
  const [history, setHistory] = useState<Move[]>([]);

  function handleSquareClick(coord: Coord) {
    const clicked = board[coord.row][coord.col];

    // Clicking one of your own pieces (re)selects it
    if (clicked?.color === turn) {
      setSelected(coord);
      return;
    }

    // Nothing selected and clicked an empty/enemy square: ignore
    if (!selected) return;

    const move: Move = { from: selected, to: coord };
    // TODO: validate here — e.g. `await postMove(move)` from ./api and only apply if legal
    setBoard((b) => applyMove(b, move));
    setHistory((h) => [...h, move]);
    setTurn((t) => (t === 'w' ? 'b' : 'w'));
    setSelected(null);
  }

  function reset() {
    setBoard(initialBoard());
    setTurn('w');
    setSelected(null);
    setHistory([]);
  }

  return (
    <div className="app">
      <div>
        <h1>Chess</h1>
        <p>{turn === 'w' ? 'White' : 'Black'} to move</p>
        <ChessBoard
          board={board}
          selected={selected}
          lastMove={history.at(-1) ?? null}
          onSquareClick={handleSquareClick}
        />
        <button className="reset" onClick={reset}>New game</button>
      </div>

      <aside className="moves">
        <h2>Moves</h2>
        <ol>
          {history.map((m, i) =>
            i % 2 === 0 ? (
              <li key={i}>
                {toSquareName(m.from)}–{toSquareName(m.to)}
                {history[i + 1] && `  ${toSquareName(history[i + 1].from)}–${toSquareName(history[i + 1].to)}`}
              </li>
            ) : null
          )}
        </ol>
      </aside>
    </div>
  );
}

export default App;