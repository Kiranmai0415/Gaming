import React, { useState } from "react";
import "./Sudoko.css";

const initialGrid = Array(5).fill("").map(() => Array(5).fill("")); // Empty 5x5 grid

const solvedGrid = [
  [1, 2, 3, 4, 5],
  [5, 3, 4, 1, 2],
  [4, 5, 1, 2, 3],
  [3, 4, 2, 5, 1],
  [2, 1, 5, 3, 4],
];

// Function to validate the 5x5 Sudoku grid
const isValidSudoku5x5 = (grid) => {
  const checkUnique = (arr) => {
    const filtered = arr.filter((num) => num !== "");
    return new Set(filtered).size === filtered.length;
  };

  // Check rows and columns
  for (let i = 0; i < 5; i++) {
    const row = grid[i];
    const col = grid.map((row) => row[i]);
    if (!checkUnique(row) || !checkUnique(col)) return false;
  }

  // For 5x5, there are no additional subgrids to check
  return true;
};

const Sudoku5x5 = () => {
  const [grid, setGrid] = useState(initialGrid);
  const [message, setMessage] = useState("");

  const handleChange = (row, col, value) => {
    if (value === "" || /^[1-5]$/.test(value)) {
      const newGrid = [...grid.map((row) => [...row])];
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
    setGrid(solvedGrid.map((row) => row.map(String))); // Display solved grid
    setMessage("Here's the solution!");
  };

  return (
    <div className="sudoku-container">
      <h1>5x5 Sudoku Game</h1>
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
        <button onClick={checkSolution}>Check Solution</button>
        <button onClick={resetGame}>Reset</button>
        <button onClick={showSolution}>Show Solution</button>
      </div>
      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default Sudoku5x5;
