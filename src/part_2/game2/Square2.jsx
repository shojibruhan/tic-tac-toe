import React from "react";

const Square2 = ({ value, onSmash }) => {
  // const [value, setValue] = useState(null);
  // const handleClick = () => {
  //   setValue("X");
  // };
  return (
    <button
      onClick={onSmash}
      className="bg-green-200 rounded-xl text-lg leading-1 border border-gray-200 h-16 w-16 m-1 gap-x-0 shadow"
    >
      {value}
    </button>
  );
};

export default Square2;
