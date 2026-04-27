import { useState, useEffect } from "react";
import { SudokuGrid } from "./SudokuGenerator";

interface SudokuBoardProps {
  initial: SudokuGrid;
  current: SudokuGrid;
  onCellChange: (row: number, col: number, value: number) => void;
  completed?: boolean;
}

export function SudokuBoard({ initial, current, onCellChange, completed }: SudokuBoardProps) {
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!selectedCell) return;

      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) {
        const { row, col } = selectedCell;
        if (initial[row][col] === 0) {
          onCellChange(row, col, num);
        }
      } else if (e.key === "Backspace" || e.key === "Delete") {
        const { row, col } = selectedCell;
        if (initial[row][col] === 0) {
          onCellChange(row, col, 0);
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedCell, initial, onCellChange]);

  const getCellClasses = (row: number, col: number) => {
    const isInitial = initial[row][col] !== 0;
    const isSelected = selectedCell?.row === row && selectedCell?.col === col;
    const rightBorder = (col + 1) % 3 === 0 && col !== 8;
    const bottomBorder = (row + 1) % 3 === 0 && row !== 8;

    return `
      w-12 h-12 flex items-center justify-center cursor-pointer
      border border-amber-900/20 transition-all duration-200
      ${rightBorder ? "border-r-2 border-r-amber-900/60" : ""}
      ${bottomBorder ? "border-b-2 border-b-amber-900/60" : ""}
      ${isInitial ? "bg-stone-200/50 font-semibold text-stone-800" : "bg-white/30 hover:bg-white/50"}
      ${isSelected ? "bg-amber-100/70 ring-2 ring-amber-600/50" : ""}
      ${completed ? "text-green-700" : ""}
    `;
  };

  return (
    <div className="relative">
      <div className="bg-stone-100/80 backdrop-blur-sm p-4 rounded-lg shadow-2xl border-4 border-amber-900/30">
        <div className="grid grid-cols-9 border-2 border-amber-900/60">
          {Array.from({ length: 9 }).map((_, row) =>
            Array.from({ length: 9 }).map((_, col) => (
              <div
                key={`${row}-${col}`}
                className={getCellClasses(row, col)}
                onClick={() => setSelectedCell({ row, col })}
              >
                <span className="select-none">
                  {current[row][col] !== 0 ? current[row][col] : ""}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Number pad for mobile/touch */}
      <div className="mt-6 grid grid-cols-5 gap-2 max-w-md mx-auto">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => {
              if (selectedCell && initial[selectedCell.row][selectedCell.col] === 0) {
                onCellChange(selectedCell.row, selectedCell.col, num);
              }
            }}
            className="w-14 h-14 bg-stone-200/80 hover:bg-stone-300/80 rounded-lg border-2 border-amber-900/30 font-semibold text-stone-800 transition-all duration-200 hover:scale-105"
            disabled={!selectedCell || (selectedCell && initial[selectedCell.row][selectedCell.col] !== 0)}
          >
            {num}
          </button>
        ))}
        <button
          onClick={() => {
            if (selectedCell && initial[selectedCell.row][selectedCell.col] === 0) {
              onCellChange(selectedCell.row, selectedCell.col, 0);
            }
          }}
          className="w-14 h-14 bg-red-200/80 hover:bg-red-300/80 rounded-lg border-2 border-amber-900/30 font-semibold text-stone-800 transition-all duration-200 hover:scale-105"
          disabled={!selectedCell || (selectedCell && initial[selectedCell.row][selectedCell.col] !== 0)}
        >
          ×
        </button>
      </div>
    </div>
  );
}
