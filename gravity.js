// Bài 2

/**
 * Cho ma trận có phần tử 0, các phần tử phía trên "rơi xuống" thay thế 0.
 * Sau khi rơi, phần tử phía trên cùng được fill bằng 0.
 *
 * Ví dụ input:
 *   4 4
 *   A 0 B 0
 *   0 C 0 D
 *   0 0 0 0
 *   E 0 F G
 */

const input = `
4 4
A 0 B 0
0 C 0 D
0 0 0 0
E 0 F G
`.trim();

const lines = input.split("\n").map((l) => l.trim());
const [N, M] = lines[0].split(" ").map(Number);
const matrix = [];

for (let i = 1; i <= N; i++) {
  matrix.push(
    lines[i].split(" ").map((v) => (v === "0" ? null : v))
  );
}

function gravity(matrix) {
  //Viết code tại đây

  const N = matrix.length, M = matrix[0].length;

  for (let c = 0; c < M; c++) {
    // Thu thập phần tử khác 0 từ trên xuống
    const vals = [];
    for (let r = 0; r < N; r++) {
      if (matrix[r][c] !== null) vals.push(matrix[r][c]);
    }

    // Điền từ dưới lên: phần tử có sẵn trước, phần còn lại 0
    for (let r = N - 1; r >= 0; r--) {
      matrix[r][c] = vals.length > 0 ? vals.pop() : 0;
    }
  }

  return matrix;
}

console.log("=== Ma trận gốc ===");
matrix.forEach((row) =>
  console.log(row.map((v) => (v === null ? 0 : v)).join("  "))
);

gravity(matrix);

console.log("\n=== Ma trận sau khi rơi ===");
matrix.forEach((row) =>
  console.log(row.map((v) => (v === null ? 0 : v)).join("  "))
);