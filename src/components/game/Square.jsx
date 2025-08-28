import React from "react";

const Square = ({ onSmash, value }) => {
  return (
    <>
      <button
        onClick={onSmash}
        className="bg-cyan-100 text-lg leading-1 border border-gray-200 h-16 w-16 m-1 gap-x-0 shadow"
      >
        {value}
      </button>
    </>
  );
};

export default Square;
