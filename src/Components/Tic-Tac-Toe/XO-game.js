import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./XO.css";

const TicTacToe = () => {
  const navigate = useNavigate();

  const [board, setBoard] = useState(Array(9).fill(null));
  const [personTurn, setPersonTurn] = useState(true); // Person = X, System = O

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

    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], winningLine: [a, b, c] };
      }
    }
    return { winner: null, winningLine: [] };
  }

  // 👉 SYSTEM MOVE
  useEffect(() => {
    if (!personTurn && !winner && !isDraw) {
      const timeout = setTimeout(() => {
        const emptyCells = board
          .map((val, idx) => (val === null ? idx : null))
          .filter((v) => v !== null);

        if (emptyCells.length === 0) return;

        const randomIndex =
          emptyCells[Math.floor(Math.random() * emptyCells.length)];

        const newBoard = [...board];
        newBoard[randomIndex] = "O";
        setBoard(newBoard);
        setPersonTurn(true);
      }, 500); // delay for natural play

      return () => clearTimeout(timeout);
    }
  }, [personTurn, board, winner, isDraw]);

  const handleClick = (i) => {
    if (!personTurn || winner || board[i]) return;

    const newBoard = [...board];
    newBoard[i] = "X";
    setBoard(newBoard);
    setPersonTurn(false);
  };

  const handleRetry = () => {
    setBoard(Array(9).fill(null));
    setPersonTurn(true);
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
        {winner === "X" && <p>🎉 Person Wins!</p>}
        {winner === "O" && <p>🤖 System Wins!</p>}
        {!winner && isDraw && <p>😐 It's a Draw!</p>}
        {!winner && !isDraw && (
          <p>Next Turn: {personTurn ? "Person" : "System"}</p>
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
        <button className="back" onClick={() => navigate("/gaming")}>
          ⬅ Back
        </button>
      </div>
    </div>
  );
};

export default TicTacToe;
