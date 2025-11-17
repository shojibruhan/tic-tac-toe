import React from "react";
import Move from "./Move";

const History = ({ history, jumpTo }) => {
  return (
    <>
      <h1 className="text-3xl text-red-500 font-semibold font-serif mb-3">
        History
      </h1>
      <div className="bg-green-200 w-64 h-auto py-2 px-3 rounded-md shadow">
        <ol>
          Moves: <Move history={history} jumpTo={jumpTo} />{" "}
        </ol>
      </div>
    </>
  );
};

export default History;
