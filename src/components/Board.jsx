import React from 'react'
const colors = {
  2: "bg-yellow-100",
  4: "bg-yellow-200",
  8: "bg-orange-300",
  16: "bg-orange-400",
  32: "bg-red-400",
  64: "bg-red-500",
  128: "bg-green-400",
  256: "bg-green-500",
  512: "bg-blue-400",
  1024: "bg-blue-500",
  2048: "bg-purple-500 text-white",
};

function Board({ board }) {

    return (
        <div className="grid grid-cols-4 gap-2 bg-gray-400 p-2 rounded-xl">
            {board.flat().map((val, i) => (
                <div
                    key={i}
                    className={`w-20 h-20 flex items-center justify-center text-2xl font-bold rounded-lg shadow-inner ${
        colors[val] || "bg-gray-200"}`}
                >
                    {val || ""}
                </div>
            ))}
        </div>
    );
} 

export default Board;
