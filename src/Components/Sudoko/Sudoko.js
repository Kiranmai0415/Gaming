import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Sudoko.css";

const initialGrid = Array(9)
  .fill("")
  .map(() => Array(9).fill(""));

const solvedGrid = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

const isValidSudoku9x9 = (grid) => {
  const checkUnique = (arr) => {
    const filtered = arr.filter((num) => num !== "");
    return new Set(filtered).size === filtered.length;
  };

  for (let i = 0; i < 9; i++) {
    const row = grid[i];
    const col = grid.map((row) => row[i]);
    if (!checkUnique(row) || !checkUnique(col)) return false;
  }

  for (let r = 0; r < 9; r += 3) {
    for (let c = 0; c < 9; c += 3) {
      const subgrid = [];
      for (let i = r; i < r + 3; i++) {
        for (let j = c; j < c + 3; j++) {
          subgrid.push(grid[i][j]);
        }
      }
      if (!checkUnique(subgrid)) return false;
    }
  }

  return true;
};

const Sudoku9x9 = () => {
  const navigate = useNavigate();

  const [grid, setGrid] = useState(initialGrid);
  const [message, setMessage] = useState("");

  const handleChange = (row, col, value) => {
    if (value === "" || /^[1-9]$/.test(value)) {
      const newGrid = grid.map((r) => [...r]);
      newGrid[row][col] = value;
      setGrid(newGrid);
    }
  };

  const checkSolution = () => {
    if (isValidSudoku9x9(grid)) {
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
      {/* Back Button */}
      <button className="backButton" onClick={() => navigate("/gaming")}>
        ← Back to Home
      </button>

      <h1>9x9 Sudoku Game</h1>

      <div className="grid-9x9">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <input
              key={`${rowIndex}-${colIndex}`}
              className="cell-9x9"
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
        <button onClick={checkSolution}>Check Solution</button>
        <button onClick={resetGame}>Reset</button>
        <button onClick={showSolution}>Show Solution</button>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default Sudoku9x9;
