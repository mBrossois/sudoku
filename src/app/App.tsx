import { useState, useEffect } from "react";
import { ZenBackground } from "./components/ZenBackground";
import { SudokuBoard } from "./components/SudokuBoard";
import { generatePuzzles, validateSudoku, SudokuPuzzle } from "./components/SudokuGenerator";
import { Button } from "./components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import confetti from "canvas-confetti";

const STORAGE_KEY = "sudoku-puzzles";
const CURRENT_PUZZLE_KEY = "sudoku-current-puzzle";

export default function App() {
  const [puzzles, setPuzzles] = useState<SudokuPuzzle[]>([]);
  const [currentPuzzleId, setCurrentPuzzleId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load puzzles from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const currentId = localStorage.getItem(CURRENT_PUZZLE_KEY);

    if (stored) {
      const parsedPuzzles = JSON.parse(stored);
      setPuzzles(parsedPuzzles);
      setCurrentPuzzleId(currentId || parsedPuzzles[0]?.id || null);
    } else {
      // Generate initial puzzles
      generateNewPuzzles();
    }
  }, []);

  // Save puzzles to localStorage whenever they change
  useEffect(() => {
    if (puzzles.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(puzzles));
    }
  }, [puzzles]);

  // Save current puzzle ID
  useEffect(() => {
    if (currentPuzzleId) {
      localStorage.setItem(CURRENT_PUZZLE_KEY, currentPuzzleId);
    }
  }, [currentPuzzleId]);

  const generateNewPuzzles = () => {
    setLoading(true);
    setTimeout(() => {
      const newPuzzles = generatePuzzles(50);
      setPuzzles(newPuzzles);
      setCurrentPuzzleId(newPuzzles[0]?.id || null);
      setLoading(false);
    }, 100);
  };

  const currentPuzzle = puzzles.find((p) => p.id === currentPuzzleId);

  const handleCellChange = (row: number, col: number, value: number) => {
    if (!currentPuzzle) return;

    setPuzzles((prev) =>
      prev.map((puzzle) => {
        if (puzzle.id === currentPuzzleId) {
          const newCurrent = puzzle.current!.map((r, i) =>
            i === row ? r.map((c, j) => (j === col ? value : c)) : [...r]
          );

          // Check if completed
          const isComplete = newCurrent.every((row) => row.every((cell) => cell !== 0));
          const isValid = isComplete && validateSudoku(newCurrent);

          if (isComplete && isValid) {
            // Celebrate!
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
            });
          }

          return {
            ...puzzle,
            current: newCurrent,
            completed: isComplete && isValid,
          };
        }
        return puzzle;
      })
    );
  };

  const resetPuzzle = () => {
    if (!currentPuzzle) return;
    setPuzzles((prev) =>
      prev.map((puzzle) =>
        puzzle.id === currentPuzzleId
          ? { ...puzzle, current: puzzle.initial.map((row) => [...row]), completed: false }
          : puzzle
      )
    );
  };

  const completedCount = puzzles.filter((p) => p.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-amber-50 to-stone-200 relative overflow-hidden">
      <ZenBackground />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-serif text-stone-800 mb-2 tracking-wide">
            数独
          </h1>
          <p className="text-stone-600 italic">Sūdoku - The Way of Numbers</p>
          <p className="text-sm text-stone-500 mt-2">
            {completedCount} of {puzzles.length} puzzles completed
          </p>
        </div>

        {loading ? (
          <div className="text-stone-600 text-xl">Generating puzzles...</div>
        ) : currentPuzzle ? (
          <>
            <SudokuBoard
              initial={currentPuzzle.initial}
              current={currentPuzzle.current!}
              onCellChange={handleCellChange}
              completed={currentPuzzle.completed}
            />

            <div className="mt-8 flex flex-wrap gap-4 items-center justify-center">
              <Select value={currentPuzzleId || ""} onValueChange={setCurrentPuzzleId}>
                <SelectTrigger className="w-64 bg-white/80 border-amber-900/30">
                  <SelectValue placeholder="Select puzzle" />
                </SelectTrigger>
                <SelectContent>
                  {puzzles.map((puzzle, idx) => (
                    <SelectItem key={puzzle.id} value={puzzle.id}>
                      Puzzle {idx + 1} {puzzle.completed ? "✓" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                onClick={resetPuzzle}
                variant="outline"
                className="bg-white/80 border-amber-900/30 hover:bg-amber-50"
              >
                Reset Puzzle
              </Button>

              <Button
                onClick={generateNewPuzzles}
                variant="outline"
                className="bg-white/80 border-amber-900/30 hover:bg-amber-50"
              >
                Generate 50 New Puzzles
              </Button>
            </div>

            {currentPuzzle.completed && (
              <div className="mt-6 text-2xl font-serif text-green-700 animate-fade-in">
                ✨ Completed with harmony! ✨
              </div>
            )}
          </>
        ) : (
          <div className="text-stone-600">No puzzles available</div>
        )}
      </div>
    </div>
  );
}