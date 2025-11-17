import React from "react";

const Move = ({ history, jumpTo }) => {
  return (
    <ol>
      {history.map((_, move) => (
        <li
          key={move}
          className="bg-green-100 p-2 shadow mb-2 rounded-md text-sm"
        >
          <button onClick={() => jumpTo(move)}>
            {move === 0 ? "Let's start the Game" : `Go to move: → ${move}`}
          </button>
        </li>
      ))}
    </ol>
  );
};

export default Move;
