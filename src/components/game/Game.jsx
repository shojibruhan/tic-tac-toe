import React from "react";
import calculateWinner from "../winnerLogic/winnerLogic";
import Square from "./Square";

const Game = ({ xIsNext, onPlay, squares }) => {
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
    onPlay(nextSqure);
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
    </>
  );
};

export default Game;
