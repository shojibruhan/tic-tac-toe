import React from "react";
import Game from "./components/game/Game";
import History from "./components/history/History";

const App = () => {
  return (
    <div>
      <h1 className="text-7xl bg-amber-100 text-center text-cyan-400 font-semibold">
        Tec Tac Toe
      </h1>
      <div className="flex flex-row justify-around  mt-16">
        <div>
          <Game />
        </div>
        <div>
          <History />
        </div>
      </div>
    </div>
  );
};

export default App;
