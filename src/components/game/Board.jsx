import React, { useState } from "react";
import History from "../history/History";
import Game from "./Game";

const Board = () => {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [xIsNext, setXIsNext] = useState(true);
  const [currentMove, setCurrentMove] = useState(0);

  const currentSquares = history[currentMove];

  const handlePlay = (nextSqure) => {
    setXIsNext(!xIsNext);
    const nextHistory = [...history.slice(0, currentMove + 1), nextSqure];
    // console.log("nextHistory: ", nextHistory);
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  };

  const jumpTo = (move) => {
    setCurrentMove(move);
    // console.log(move % 2 === 0);
    // console.log(move, xIsNext, currentSquares[move]);
    setXIsNext(move % 2 === 0);
  };

  return (
    <div className="mb-10">
      <h1 className="text-7xl bg-amber-100 text-center text-cyan-400 font-semibold">
        Tec Tac Toe
      </h1>
      <div className="flex flex-row justify-around  mt-16">
        <div>
          <Game
            xIsNext={xIsNext}
            squares={currentSquares}
            onPlay={handlePlay}
          />
          <button
            onClick={() => {
              const resetHistory = history.slice().fill(null);
              console.log([resetHistory]);
              setHistory([null]);
            }}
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

export default Board;
