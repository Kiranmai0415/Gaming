import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Sudoko.css";

const initialGrid = Array(5)
  .fill("")
  .map(() => Array(5).fill(""));

const solvedGrid = [
  [1, 2, 3, 4, 5],
  [5, 3, 4, 1, 2],
  [4, 5, 1, 2, 3],
  [3, 4, 2, 5, 1],
  [2, 1, 5, 3, 4],
];

const isValidSudoku5x5 = (grid) => {
  const checkUnique = (arr) => {
    const filtered = arr.filter((num) => num !== "");
    return new Set(filtered).size === filtered.length;
  };

  for (let i = 0; i < 5; i++) {
    const row = grid[i];
    const col = grid.map((row) => row[i]);
    if (!checkUnique(row) || !checkUnique(col)) return false;
  }
  return true;
};

const Sudoku5x5 = () => {
  const navigate = useNavigate();
  const [grid, setGrid] = useState(initialGrid);
  const [message, setMessage] = useState("");

  const handleChange = (row, col, value) => {
    if (value === "" || /^[1-5]$/.test(value)) {
      const newGrid = grid.map((r) => [...r]);
      newGrid[row][col] = value;
      setGrid(newGrid);
    }
  };

  const checkSolution = () => {
    if (isValidSudoku5x5(grid)) {
      setMessage("🎉 Congratulations! The solution is correct.");
    } else {
      setMessage("❌ Incorrect solution. Try again!");
    }
  };

  const resetGame = () => {
    setGrid(initialGrid);
    setMessage("");
  };

  const showSolution = () => {
    setGrid(solvedGrid.map((row) => row.map(String)));
    setMessage("Here's the solution!");
  };

  return (
    <div className="sudoku-container">
      <h1>5×5 Sudoku Game</h1>

      <div className="grid-5x5">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <input
              key={`${rowIndex}-${colIndex}`}
              className="cell-5x5"
              type="text"
              value={cell}
              onChange={(e) =>
                handleChange(rowIndex, colIndex, e.target.value)
              }
            />
          ))
        )}
      </div>

      <div className="buttons">
        <button onClick={checkSolution}>Check</button>
        <button onClick={resetGame}>Reset</button>
        <button onClick={showSolution}>Solution</button>
      </div>

      {message && <p className="message">{message}</p>}

      {/* 🔙 Back Button */}
      <button className="back-btn" onClick={() => navigate("/gaming")}>
        ⬅ Back to Home
      </button>
    </div>
  );
};

export default Sudoku5x5;
