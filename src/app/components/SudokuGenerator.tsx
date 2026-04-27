// Sudoku generation and validation logic
export type SudokuGrid = number[][];

export interface SudokuPuzzle {
  id: string;
  initial: SudokuGrid;
  solved: SudokuGrid;
  current?: SudokuGrid;
  completed?: boolean;
}

// Check if a number is valid in a given position
function isValid(grid: SudokuGrid, row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 box
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[i + startRow][j + startCol] === num) return false;
    }
  }

  return true;
}

// Solve sudoku using backtracking
function solveSudoku(grid: SudokuGrid): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            if (solveSudoku(grid)) {
              return true;
            }
            grid[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Generate a complete valid sudoku
function generateCompleteSudoku(): SudokuGrid {
  const grid: SudokuGrid = Array(9).fill(0).map(() => Array(9).fill(0));

  // Fill diagonal 3x3 boxes first (they don't affect each other)
  for (let box = 0; box < 9; box += 3) {
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    // Shuffle
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }

    let idx = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        grid[box + i][box + j] = nums[idx++];
      }
    }
  }

  solveSudoku(grid);
  return grid;
}

// Create a puzzle by removing numbers from a complete grid
function createPuzzle(difficulty: 'easy' | 'medium' | 'hard' = 'medium'): SudokuGrid {
  const solved = generateCompleteSudoku();
  const puzzle = solved.map(row => [...row]);

  const cellsToRemove = difficulty === 'easy' ? 35 : difficulty === 'medium' ? 45 : 55;
  let removed = 0;

  while (removed < cellsToRemove) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);

    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      removed++;
    }
  }

  return puzzle;
}

// Validate if a sudoku grid is valid
export function validateSudoku(grid: SudokuGrid): boolean {
  // Check all rows
  for (let row = 0; row < 9; row++) {
    const seen = new Set();
    for (let col = 0; col < 9; col++) {
      const num = grid[row][col];
      if (num !== 0) {
        if (seen.has(num)) return false;
        seen.add(num);
      }
    }
  }

  // Check all columns
  for (let col = 0; col < 9; col++) {
    const seen = new Set();
    for (let row = 0; row < 9; row++) {
      const num = grid[row][col];
      if (num !== 0) {
        if (seen.has(num)) return false;
        seen.add(num);
      }
    }
  }

  // Check all 3x3 boxes
  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const seen = new Set();
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const num = grid[boxRow * 3 + i][boxCol * 3 + j];
          if (num !== 0) {
            if (seen.has(num)) return false;
            seen.add(num);
          }
        }
      }
    }
  }

  return true;
}

// Check if puzzle matches solution
export function checkSolution(initial: SudokuGrid, solved: SudokuGrid): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (initial[row][col] !== 0 && initial[row][col] !== solved[row][col]) {
        return false;
      }
    }
  }
  return validateSudoku(solved);
}

// Generate multiple puzzles
export function generatePuzzles(count: number): SudokuPuzzle[] {
  const puzzles: SudokuPuzzle[] = [];
  const difficulties: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];

  for (let i = 0; i < count; i++) {
    const difficulty = difficulties[i % 3];
    const initial = createPuzzle(difficulty);
    const solved = initial.map(row => [...row]);
    solveSudoku(solved);

    // Validate the puzzle
    if (checkSolution(initial, solved) && validateSudoku(solved)) {
      puzzles.push({
        id: `sudoku-${Date.now()}-${i}`,
        initial,
        solved,
        current: initial.map(row => [...row])
      });
    }
  }

  return puzzles;
}
