// Bài 3

/**
 * Input:
 *   Dòng 1: N M (số hàng, số cột)
 *   N dòng tiếp: M chữ cái cách nhau bởi dấu cách
 *   Ràng buộc: ma trận không có nhóm 3+ phần tử giống nhau liền kề.
 *
 * Tìm tất cả cặp 2 phần tử đứng cạnh nhau (ngang/dọc)
 * có thể đổi chỗ để tạo ra nhóm 3+ phần tử giống nhau liền kề.
 */

const input = `
4 5
A B A A B
B C C B A
A B A C B
D A C A D
`.trim();

const lines = input.split("\n").map((l) => l.trim());
const [N, M] = lines[0].split(" ").map(Number);
const matrix = [];

for (let i = 1; i <= N; i++) {
  matrix.push(lines[i].split(" "));
}

// Kiểm tra ma trận có nhóm 3+ không
function hasGroup(mat) {
  const N = mat.length, M = mat[0].length;

  for (let r = 0; r < N; r++) {
    let count = 1;
    for (let c = 1; c < M; c++) {
      if (mat[r][c] === mat[r][c - 1]) count++;
      else count = 1;
      if (count >= 3) return true;
    }
  }

  for (let c = 0; c < M; c++) {
    let count = 1;
    for (let r = 1; r < N; r++) {
      if (mat[r][c] === mat[r - 1][c]) count++;
      else count = 1;
      if (count >= 3) return true;
    }
  }

  return false;
}

// Kiểm tra tại (r,c) có nằm trong nhóm 3+ không
function isPartOfGroup(mat, r, c) {
  const ch = mat[r][c];
  const N = mat.length, M = mat[0].length;

  let count = 1;
  for (let k = c - 1; k >= 0 && mat[r][k] === ch; k--) count++;
  for (let k = c + 1; k < M && mat[r][k] === ch; k++) count++;
  if (count >= 3) return true;

  count = 1;
  for (let k = r - 1; k >= 0 && mat[k][c] === ch; k--) count++;
  for (let k = r + 1; k < N && mat[k][c] === ch; k++) count++;
  if (count >= 3) return true;

  return false;
}

function findSwaps(matrix) {
  //Viết code tại đây

  const N = matrix.length, M = matrix[0].length;
  const results = [];
  const dirs = [[0, 1], [1, 0]];

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < M; c++) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= N || nc >= M) continue;
        if (matrix[r][c] === matrix[nr][nc]) continue;

        [matrix[r][c], matrix[nr][nc]] = [matrix[nr][nc], matrix[r][c]];

        const match1 = isPartOfGroup(matrix, r, c);
        const match2 = isPartOfGroup(matrix, nr, nc);

        if (match1 || match2) {
          results.push(
            `(${r},${c}) (${nr},${nc})`);
        }

        [matrix[r][c], matrix[nr][nc]] = [matrix[nr][nc], matrix[r][c]];
      }
    }
  }

  return results;
}

// Kiểm tra ràng buộc đầu vào
if (hasGroup(matrix)) {
  console.log("LỖI: Ma trận đầu vào có chứa nhóm 3+ phần tử liền kề!");
  process.exit(1);
}

console.log(`Ma trận ${N}x${M}:`);
matrix.forEach((row) => console.log(row.join(" ")));
console.log("\n--- Các cặp có thể đổi ---");

const swaps = findSwaps(matrix);
if (swaps.length === 0) {
  console.log("Không có cặp nào.");
} else {
  swaps.forEach((s) => console.log(s));
}
console.log(`\nTổng cộng: ${swaps.length} cặp.`);

console.log(swaps);
