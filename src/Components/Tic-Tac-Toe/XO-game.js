import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./XO.css";

const TicTacToe = () => {
  const navigate = useNavigate();

  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXisNext] = useState(true);

  const { winner, winningLine } = calculateWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return { winner: squares[a], winningLine: lines[i] };
      }
    }
    return { winner: null, winningLine: [] };
  }

  const handleClick = (i) => {
    if (winner || board[i]) return;

    const newBoard = [...board];
    newBoard[i] = xIsNext ? "X" : "O";

    setBoard(newBoard);
    setXisNext(!xIsNext);
  };

  const handleRetry = () => {
    setBoard(Array(9).fill(null));
    setXisNext(true);
  };

  const Square = ({ value, onClick, isWinningSquare }) => (
    <button
      className={`square ${isWinningSquare ? "winning" : ""}`}
      onClick={onClick}
    >
      {value}
    </button>
  );

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>

      <div className="game-info">
        {winner && <p>🎉 Winner: {winner}</p>}
        {!winner && isDraw && <p>😐 It's a Draw!</p>}
        {!winner && !isDraw && (
          <p>Next Player: {xIsNext ? "X" : "O"}</p>
        )}
      </div>

      <div className="board">
        {board.map((square, i) => (
          <Square
            key={i}
            value={square}
            onClick={() => handleClick(i)}
            isWinningSquare={winningLine.includes(i)}
          />
        ))}
      </div>

      <div className="buttons">
        <button className="retry" onClick={handleRetry}>
          🔄 Retry
        </button>
        <button className="back" onClick={() => navigate("/")}>
          ⬅ Back
        </button>
      </div>
    </div>
  );
};

export default TicTacToe;
