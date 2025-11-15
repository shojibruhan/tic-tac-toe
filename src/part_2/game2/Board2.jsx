import React, { useState } from "react";
import Square2 from "./Square2";

const Board2 = () => {
  const [value, setValue] = useState("X");
  const handleClick = () => {
    console.log("object");
  };
  return (
    <div className="mb-10">
      <h1 className="text-7xl bg-amber-100 text-center text-cyan-400 font-semibold">
        Tec Tac Toe
      </h1>
      <div className="mt-16">
        <div>
          <Square2 onSmash={handleClick} value={value} />
          <Square2 onSmash={handleClick} value={value} />
          <Square2 onSmash={handleClick} value={value} />
        </div>
        <div>
          <Square2 onSmash={handleClick} value={value} />
          <Square2 onSmash={handleClick} value={value} />
          <Square2 onSmash={handleClick} value={value} />
        </div>
        <div>
          <Square2 onSmash={handleClick} value={value} />
          <Square2 onSmash={handleClick} value={value} />
          <Square2 onSmash={handleClick} value={value} />
        </div>
      </div>
    </div>
  );
};

export default Board2;
