import React from "react";

const History = ({ history, jumpTo }) => {
  const moves = history.map((square, move) => {
    // console.log(square);
    let description;
    if (move > 0) {
      description = `Go to the move 👉 ${move}`;
    } else {
      description = "Let's Start The Game";
    }

    return (
      <li
        key={move}
        className="text-rose-500 border border-gray-400 px-3 py-1 rounded mb-1 mx-2 shadow"
      >
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });
  return (
    <>
      <h1 className="text-3xl text-red-500 font-semibold font-serif mb-3">
        History
      </h1>
      <div className="bg-green-200 w-64 h-auto py-2 px-3 rounded-md shadow">
        <ol>Moves: {moves}</ol>
      </div>
    </>
  );
};

export default History;
