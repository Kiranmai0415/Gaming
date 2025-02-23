import React, { useState } from "react";
import './Styles';

// Gesture emoji mappings
const gestures = {
    Rock: "✊",
    Paper: "🤚",
    Scissors: "✌️",
};

const RockPaperScissors = () => {
    const [userChoice, setUserChoice] = useState("");
    const [computerChoice, setComputerChoice] = useState("");
    const [result, setResult] = useState("");

    const choices = ["Rock", "Paper", "Scissors"]; // This should be an array of strings

    const getRandomChoice = () => choices[Math.floor(Math.random() * choices.length)];

    const determineWinner = (user, computer) => {
        if (user === computer) return "It's a tie!";
        if (
            (user === "Rock" && computer === "Scissors") ||
            (user === "Paper" && computer === "Rock") ||
            (user === "Scissors" && computer === "Paper")
        ) return "You win!";
        return "You lose!";
    };

    const handleChoice = (choice) => {
        const computer = getRandomChoice();
        setUserChoice(choice);
        setComputerChoice(computer);
        setResult(determineWinner(choice, computer));
    };

    return (
        <>
            <h1 className="title">Rock Paper Scissors</h1>
            <div className="container">
                <div className="choices">
                    {choices.map((choice) => (
                        <button
                            key={choice}
                            className="button"
                            onClick={() => handleChoice(choice)}  // choice is a string here
                        >
                            {gestures[choice]} {choice}  {/* Using gestures object to get the emoji */}
                        </button>
                    ))}
                </div>
            </div>
            <div>
                {userChoice && (
                    <div className="result">
                        <p>Your Choice: {gestures[userChoice]} {userChoice}</p>
                        <p>Computer's Choice: {gestures[computerChoice]} {computerChoice}</p>
                        <h2>{result}</h2>
                        <button
                            className="resetButton"
                            onClick={() => {
                                setUserChoice("");
                                setComputerChoice("");
                                setResult("");
                            }}
                        >
                            Play Again
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default RockPaperScissors;
