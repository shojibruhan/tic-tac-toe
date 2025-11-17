import React, { useState } from "react";
import Board2 from "./Board2";
import History from "./History";

const Game = () => {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [xIsNext, setXIsNext] = useState(true);
  const [currentMove, setCurrentMove] = useState(0);

  // const currentSquares = history[history.length - 1];
  const currentSquares = history[currentMove];

  const handlePlay = (nextSqure) => {
    setXIsNext(!xIsNext);
    const nextHistory = [...history.slice(0, currentMove + 1), nextSqure];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  };
  const jumpTo = (move) => {
    setCurrentMove(move);
    setXIsNext(move % 2 == 0);
  };

  const handleReset = () => {
    const emptyBoard = Array(9).fill(null);
    // setHistory([...history, Array(9).fill(null)]);
    setHistory([emptyBoard]);
    setXIsNext(true);
    setCurrentMove(0);
  };
  // const handleReset = () => setHistory([]);
  return (
    <div className="mb-10 bg-green-400 min-h-screen">
      <h1 className="text-7xl bg-green-300 text-center text-gray-600 font-serif font-semibold">
        Tec Tac Toe
      </h1>
      <div className="flex flex-row justify-around  mt-16">
        <div className="bg-green-300 p-10 rounded-2xl shadow">
          <Board2
            xIsNext={xIsNext}
            squares={currentSquares}
            onPlay={handlePlay}
          />
          <button
            onClick={handleReset}
            className="bg-indigo-400 px-3 py-1 rounded-md mt-5 text-white font-semibold shadow"
          >
            Reset
          </button>
        </div>
        <div>
          <History history={history} jumpTo={jumpTo} />
        </div>
      </div>
    </div>
  );
};

export default Game;
