import React, { useState } from "react";
import calculateWinner from "../winnerLogic/winnerLogic";
import Square from "./Square";

const Game = () => {
  const [squares, setSqueres] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winner = calculateWinner(squares);
  let status;

  if (winner) {
    status = `Winner is ${winner}`;
  } else {
    status = "Next Player:" + (xIsNext ? "X" : "0");
  }

  const handleClick = (i) => {
    if (squares[i] || winner) {
      return;
    }
    let value = xIsNext ? "X" : "0";
    const nextSqure = squares.slice();
    nextSqure[i] = value;
    setSqueres(nextSqure);
    setXIsNext(!xIsNext);
  };
  return (
    <>
      <h1 className="text-3xl text-red-500 font-semibold font-serif mb-3">
        {status}
      </h1>

      <div className="grid grid-cols-3">
        <Square onSmash={() => handleClick(0)} value={squares[0]} />
        <Square onSmash={() => handleClick(1)} value={squares[1]} />
        <Square onSmash={() => handleClick(2)} value={squares[2]} />
        <Square onSmash={() => handleClick(3)} value={squares[3]} />
        <Square onSmash={() => handleClick(4)} value={squares[4]} />
        <Square onSmash={() => handleClick(5)} value={squares[5]} />
        <Square onSmash={() => handleClick(6)} value={squares[6]} />
        <Square onSmash={() => handleClick(7)} value={squares[7]} />
        <Square onSmash={() => handleClick(8)} value={squares[8]} />
      </div>
      <button
        onClick={() => setSqueres(Array(9).fill(null))}
        className="bg-indigo-400 px-3 py-1 rounded-md mt-5 text-white font-semibold shadow"
      >
        Reset
      </button>
    </>
  );
};

export default Game;
