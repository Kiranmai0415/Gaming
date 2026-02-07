import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Snake.css";

function SnakeGame() {
  const navigate = useNavigate();

  const [egg, setEgg] = useState({ x: 10, y: 10 });
  const [snake, setSnake] = useState([{ x: 5, y: 5 }]);
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem("high-score")) || 0
  );
  const [gameOver, setGameOver] = useState(false);

  const snakeRef = useRef(snake);
  const directionRef = useRef(direction);

  useEffect(() => {
    snakeRef.current = snake;
    directionRef.current = direction;
  }, [snake, direction]);

  const resetGame = () => {
    setSnake([{ x: 5, y: 5 }]);
    setDirection({ x: 0, y: 0 });
    setScore(0);
    setEgg({
      x: Math.floor(Math.random() * 15) + 1,
      y: Math.floor(Math.random() * 15) + 1,
    });
    setGameOver(false);
  };

  const handleGameOver = () => {
    setGameOver(true);
    resetGame();
  };

  const changeDirection = (key) => {
    if (key === "ArrowUp" && directionRef.current.y !== 1) {
      setDirection({ x: 0, y: -1 });
    } else if (key === "ArrowDown" && directionRef.current.y !== -1) {
      setDirection({ x: 0, y: 1 });
    } else if (key === "ArrowLeft" && directionRef.current.x !== 1) {
      setDirection({ x: -1, y: 0 });
    } else if (key === "ArrowRight" && directionRef.current.x !== -1) {
      setDirection({ x: 1, y: 0 });
    }
  };

  useEffect(() => {
    const gameLoop = setInterval(() => {
      setSnake((prevSnake) => {
        const newHead = {
          x: prevSnake[0].x + directionRef.current.x,
          y: prevSnake[0].y + directionRef.current.y,
        };

        // Wall collision
        if (
          newHead.x <= 0 ||
          newHead.x > 15 ||
          newHead.y <= 0 ||
          newHead.y > 15
        ) {
          handleGameOver();
          return prevSnake;
        }

        // Self collision
        for (let segment of prevSnake) {
          if (segment.x === newHead.x && segment.y === newHead.y) {
            handleGameOver();
            return prevSnake;
          }
        }

        // Eat egg
        if (newHead.x === egg.x && newHead.y === egg.y) {
          setScore((prev) => {
            const newScore = prev + 1;
            if (newScore > highScore) {
              setHighScore(newScore);
              localStorage.setItem("high-score", newScore);
            }
            return newScore;
          });

          setEgg({
            x: Math.floor(Math.random() * 15) + 1,
            y: Math.floor(Math.random() * 15) + 1,
          });

          return [newHead, ...prevSnake];
        }

        const newSnake = [newHead, ...prevSnake];
        newSnake.pop();
        return newSnake;
      });
    }, 200);

    return () => clearInterval(gameLoop);
  }, [egg, highScore]);

  return (
    <>
      {/* Back Button */}
      <button className="backButton" onClick={() => navigate("/gaming")}>
        ← Back to Home
      </button>

      <div className="game-details">
        <span className="score">Score: {score}</span>
        <span className="high-score">High Score: {highScore}</span>
      </div>

      <div className="Container">
        <div className="wrapper">
          <div className="play-board">
            <div
              className="food"
              style={{ gridArea: `${egg.y} / ${egg.x}` }}
            ></div>

            {snake.map((segment, index) => (
              <div
                key={index}
                className="head"
                style={{ gridArea: `${segment.y} / ${segment.x}` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="arrow-keys">
          <button className="arrow-btn up" onClick={() => changeDirection("ArrowUp")}>↑</button>

          <div>
            <button className="arrow-btn left" onClick={() => changeDirection("ArrowLeft")}>←</button>
            <button className="arrow-btn right" onClick={() => changeDirection("ArrowRight")}>→</button>
          </div>

          <button className="arrow-btn down" onClick={() => changeDirection("ArrowDown")}>↓</button>
        </div>
      </div>
    </>
  );
}

export default SnakeGame;
