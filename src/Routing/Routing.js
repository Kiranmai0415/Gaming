import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import TicTacToe from '../Components/Tic-Tac-Toe/XO-game';
import SnakeGame from '../Components/Snake/Snake';
import Sudoku from '../Components/Sudoko/Sudoko';
import Sudoku3 from '../Components/Sudoko/Sudoko3';
import Sudoku15 from '../Components/Sudoko/Sudoko15';
import Sudoku5x5 from '../Components/Sudoko/Sudoku5';
import Main from '../Components/Main';
import RockPaperScissors from '../Components/RockPaperScissor/RPS';

function Gaming() {

    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path='/tic-tac-toe' element={<TicTacToe />} />
                    <Route path='/rock-paper-scissors' element={<RockPaperScissors />} />
                    <Route path='/snake-game' element={<SnakeGame />} />
                    <Route path='/sudoku-9x9' element={<Sudoku/>}/>
                    <Route path='/sudoku-3x3' element={<Sudoku3/>}/>
                    <Route path='/sudoku-15' element={<Sudoku15/>}/>
                    <Route path='/sudoku-5x5' element={<Sudoku5x5/>}/>
                    <Route path='/gaming' element={<Main/>}/>
                </Routes>
            </BrowserRouter>
        </>
    );
}
export default Gaming