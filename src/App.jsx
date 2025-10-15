import { useState, useEffect } from "react";
import Board from "./components/Board";
import {
  addRandomTile,
  moveLeft,
  moveRight,
  moveUp,
  moveDown,
} from "./utils/gameLogic";

const initBoard = () => {
  let board = Array(4)
    .fill()
    .map(() => Array(4).fill(0));
  addRandomTile(board);
  addRandomTile(board);
  return board;
};

const boardsEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
 
const checkGameOver = (board) => {
  const scoreObj = { value: 0 };
  if (!boardsEqual(board, moveLeft(board.map(r => [...r]), scoreObj)) ||
    !boardsEqual(board, moveRight(board.map(r => [...r]), scoreObj)) ||
    !boardsEqual(board, moveUp(board.map(r => [...r]), scoreObj)) ||
    !boardsEqual(board, moveDown(board.map(r => [...r]), scoreObj))) {
      return false; 
  }
  return true; 
};

export default function App() {
  const [board, setBoard] = useState(initBoard);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const handleKey = (e) => {
    if (gameOver) return;

    const newBoard = board.map((row) => [...row]);
    const scoreObj = { value: 0 };
    let movedBoard;

    switch (e.key) {
      case "ArrowLeft":
        movedBoard = moveLeft(newBoard, scoreObj);
        break;
      case "ArrowRight":
        movedBoard = moveRight(newBoard, scoreObj);
        break;
      case "ArrowUp":
        movedBoard = moveUp(newBoard, scoreObj);
        break;
      case "ArrowDown":
        movedBoard = moveDown(newBoard, scoreObj);
        break;
      default:
        return;
    }

    if (!boardsEqual(board, movedBoard)) {
      const updated = addRandomTile(movedBoard);
      setBoard([...updated]);
      setScore((prev) => prev + scoreObj.value);

      if (checkGameOver(updated)) {
        setGameOver(true);
        setTimeout(() => alert("Game Over! No more moves."), 500);
      }
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <h1 className="text-3xl font-bold">2048 Game</h1>
      
      <Board board={board} />
      
      <p className="text-lg font-semibold">Score: {score}</p>
      
      {gameOver && (
        <p className="text-red-600 font-bold">Game Over..</p>
      )}

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-md mt-2 cursor-pointer"
        onClick={() => {
          setBoard(initBoard());
          setScore(0);
          setGameOver(false);
        }}
      >
        Restart
      </button>
    </div>
  );
}
