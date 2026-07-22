// Bài 4

/**
 * Input:
 *   Dòng 1: N M (số hàng, số cột)
 *   N dòng tiếp: M chữ cái cách nhau bởi dấu cách
 *   Dòng cuối: r c (vị trí xuất phát)
 *
 * Tìm số ô trong vùng đồng nhất chứa ô (r,c).
 * Vùng đồng nhất: các ô cùng ký tự, kề nhau theo 8 hướng.
 */

const input = `
4 4
A A B C
A A A X
B B A Y
Z Z Z A
2 2
`.trim();

const lines = input.split("\n").map((l) => l.trim());
const [N, M] = lines[0].split(" ").map(Number);
const matrix = [];

for (let i = 1; i <= N; i++) {
  matrix.push(lines[i].split(" "));
}

const [sr, sc] = lines[N + 1].split(" ").map(Number);

// 8 hướng kề nhau
const dirs = [
  [-1, -1], [-1, 0], [-1, 1],
  [ 0, -1],          [ 0, 1],
  [ 1, -1], [ 1, 0], [ 1, 1],
];

function countRegion(mat, r, c) {
  // Viết code tại đây

  const N = mat.length, M = mat[0].length;
  const ch = mat[r][c];
  const visited = Array.from({ length: N }, () => Array(M).fill(false));
  const stack = [[r, c]];
  visited[r][c] = true;
  let count = 0;

  while (stack.length > 0) {
    const [cr, cc] = stack.pop();
    count++;

    for (const [dr, dc] of dirs) {
      const nr = cr + dr, nc = cc + dc;
      if (nr < 0 || nr >= N || nc < 0 || nc >= M) continue;
      if (visited[nr][nc]) continue;
      if (mat[nr][nc] !== ch) continue;

      visited[nr][nc] = true;
      stack.push([nr, nc]);
    }
  }

  return count;
}

console.log(`Ma trận ${N}x${M}:`);
matrix.forEach((row) => console.log(row.join(" ")));

const tests = [[sr, sc]];
console.log("\n--- Kết quả ---");
for (const [r, c] of tests) {
  console.log(`(${r},${c}) [${matrix[r][c]}] → ${countRegion(matrix, r, c)} ô`);
}
