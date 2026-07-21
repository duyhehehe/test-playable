//Bài 1

/**
 * Input:
 *   Dòng 1: N M (số hàng, số cột)
 *   N dòng tiếp: M chữ cái cách nhau bởi dấu cách
 *
 * Ví dụ:
 *   5 5
 *   A B A A A
 *   B C C C B
 *   A C A B A
 *   D C C B A
 *   D D C A A
 */

const input = `
5 5
A B A A A
B C C C B
A C A B A
D C C B A
D D C A A
`.trim();

const lines = input.split("\n").map((l) => l.trim());
const [N, M] = lines[0].split(" ").map(Number);
const matrix = [];

for (let i = 1; i <= N; i++) {
  matrix.push(lines[i].split(" "));
}

function findGroups(matrix) {
  //Viết code tại đây

  const results = [];
  const N = matrix.length, M = matrix[0].length;

  // Hàng ngang
  for (let r = 0; r < N; r++) {
    let start = 0;
    for (let c = 1; c <= M; c++) {
      if (c === M || matrix[r][c] !== matrix[r][start]) {
        if (c - start >= 3) {
          const pos = [];
          for (let k = start; k < c; k++) pos.push(`(${r},${k})`);
          results.push(`${matrix[r][start]} ${pos.join(" ")}`);
        }
        start = c;
      }
    }
  }

  // Hàng dọc
  for (let c = 0; c < M; c++) {
    let start = 0;
    for (let r = 1; r <= N; r++) {
      if (r === N || matrix[r][c] !== matrix[start][c]) {
        if (r - start >= 3) {
          const pos = [];
          for (let k = start; k < r; k++) pos.push(`(${k},${c})`);
          results.push(`${matrix[start][c]} ${pos.join(" ")}`);
        }
        start = r;
      }
    }
  }

  return results;
}

console.log(`Ma trận ${N}x${M}:`);
matrix.forEach((row) => console.log(row.join(" ")));
console.log("\n--- Kết quả ---");

const groups = findGroups(matrix);
groups.forEach((g) => console.log(g));

