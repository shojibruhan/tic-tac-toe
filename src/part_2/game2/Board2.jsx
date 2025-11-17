import React from "react";
import calculateWinner from "../../components/winnerLogic/winnerLogic";
import Square2 from "./Square2";

const Board2 = ({ xIsNext, squares, onPlay }) => {
  let winner = calculateWinner(squares);
  let status;

  if (winner) {
    status = `Winner: ${winner}`;
  } else {
    status = `Next Player: ${xIsNext ? "X" : "0"}`;
  }
  const handleClick = (idx) => {
    if (squares[idx] || calculateWinner(squares)) return;
    const nextSqure = squares.slice();
    if (xIsNext) {
      nextSqure[idx] = "X";
    } else {
      nextSqure[idx] = "0";
    }
    onPlay(nextSqure);
  };

  // const handleReset = () => {
  //   setSquares([null]);
  // };

  return (
    <>
      <h1 className="text-3xl text-red-500 font-semibold font-serif mb-3">
        {status}
      </h1>
      <div className="grid grid-cols-3">
        <Square2 value={squares[0]} onSmash={() => handleClick(0)} />
        <Square2 value={squares[1]} onSmash={() => handleClick(1)} />
        <Square2 value={squares[2]} onSmash={() => handleClick(2)} />
        <Square2 value={squares[3]} onSmash={() => handleClick(3)} />
        <Square2 value={squares[4]} onSmash={() => handleClick(4)} />
        <Square2 value={squares[5]} onSmash={() => handleClick(5)} />
        <Square2 value={squares[6]} onSmash={() => handleClick(6)} />
        <Square2 value={squares[7]} onSmash={() => handleClick(7)} />
        <Square2 value={squares[8]} onSmash={() => handleClick(8)} />
      </div>
    </>
  );
};

export default Board2;
