import { useState } from "react";

import "./App.css";
import Player from "./assets/components/Player";
import GameBoard from "./assets/components/GameBoard";

function App() {
  return (
    <main>
      <div id="game-container">
        <ol id="players">
      <Player className= 'player' initialName="Player I" info="X" />
      <Player className= 'player' initialName="Player II" info="0" />

       
        </ol>
      <GameBoard />
      </div>
    </main>
  );
}

export default App;


