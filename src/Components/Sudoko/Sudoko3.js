import React, { useState } from "react";
import "./Sudoko.css";

const initialGrid = Array(3).fill("").map(() => Array(3).fill("")); // Empty 3x3 grid

const solvedGrid = [
  [1, 2, 3],
  [3, 1, 2],
  [2, 3, 1],
];

// Function to validate the 3x3 Sudoku grid
const isValidSudoku3x3 = (grid) => {
  const checkUnique = (arr) => {
    const filtered = arr.filter((num) => num !== "");
    return new Set(filtered).size === filtered.length;
  };

  // Check rows and columns
  for (let i = 0; i < 3; i++) {
    const row = grid[i];
    const col = grid.map((row) => row[i]);
    if (!checkUnique(row) || !checkUnique(col)) return false;
  }

  // For 3x3, there are no additional subgrids to check
  return true;
};

const Sudoku3x3 = () => {
  const [grid, setGrid] = useState(initialGrid);
  const [message, setMessage] = useState("");

  const handleChange = (row, col, value) => {
    if (value === "" || /^[1-3]$/.test(value)) {
      const newGrid = [...grid.map((row) => [...row])];
      newGrid[row][col] = value;
      setGrid(newGrid);
    }
  };

  const checkSolution = () => {
    if (isValidSudoku3x3(grid)) {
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
    setGrid(solvedGrid.map((row) => row.map(String))); // Display solved grid
    setMessage("Here's the solution!");
  };

  return (
    <div className="sudoku-container">
      <h1>3x3 Sudoku Game</h1>
      <div className="grid-3x3">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <input
              key={`${rowIndex}-${colIndex}`}
              className="cell-3x3"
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

export default Sudoku3x3;
