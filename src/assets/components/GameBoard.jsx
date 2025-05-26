import React from "react";
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export default function GameBoard() {
  return (
    <ol>
      {initialGameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          {row.map((playerSymbol, colIndex) => (
            <li key={colIndex}>
              <button>{playerSymbol}</button>
            </li>
          ))}
        </li>
      ))}
    </ol>
  );
}
