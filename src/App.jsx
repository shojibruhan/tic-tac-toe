import React from "react";
import Board from "./components/game/Board";
import Board2 from "./part_2/game2/Board2";

const App = () => {
  return (
    <div>
      <Board2 />
      <hr />
      <br />
      <Board />
    </div>
  );
};

export default App;
