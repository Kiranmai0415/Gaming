import React from "react";
import { Link } from "react-router-dom";
import XO from "./Images/xo.png";
import Snake from "./Images/Snake.png";
import Sudoko3 from "./Images/3X3.png";
import Sudoko5 from "./Images/5X5.png";
import Sudoko9 from "./Images/9X9.png";
import Rock from "./Images/Rps.png";
import "./Main.css";

function Main() {
  return (
    <div className="main-container">
      <h1 className="title">🎮 Game Center</h1>

      <div className="game-selection">
        <div className="game-card">
          <img src={XO} alt="Tic Tac Toe" />
          <Link to="/tic-tac-toe">
            <button>Tic Tac Toe</button>
          </Link>
        </div>

        <div className="game-card">
          <img src={Snake} alt="Snake Game" />
          <Link to="/snake-game">
            <button>Snake Game</button>
          </Link>
        </div>

        <div className="game-card">
          <img src={Sudoko3} alt="Sudoku 3x3" />
          <Link to="/sudoku-3x3">
            <button>Sudoku 3x3</button>
          </Link>
        </div>

        <div className="game-card">
          <img src={Sudoko5} alt="Sudoku 5x5" />
          <Link to="/sudoku-5x5">
            <button>Sudoku 5x5</button>
          </Link>
        </div>

        <div className="game-card">
          <img src={Sudoko9} alt="Sudoku 9x9" />
          <Link to="/sudoku-9x9">
            <button>Sudoku 9x9</button>
          </Link>
        </div>

        <div className="game-card">
          <img src={Rock} alt="Rock Paper Scissors" />
          <Link to="/rock-paper-scissors">
            <button>Rock Paper Scissors</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Main;
