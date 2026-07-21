// Bài 5

/**
 * Xoay hình vuông con 90° theo chiều kim đồng hồ.
 *
 * Input:
 *   Dòng 1: N M (kích thước ma trận)
 *   N dòng tiếp: M chữ cái
 *   Dòng cuối: Q (số truy vấn)
 *   Q dòng tiếp: row col size (góc trên-trái + kích thước)
 *
 * Công thức xoay 90° CW: new[j][size-1-i] = old[i][j]
 */

const input = `
4 5
A B C D E
F G H I J
K L M N O
P Q R S T
2
0 0 3
1 1 2
`.trim();

const lines = input.split("\n").map((l) => l.trim());
const [N, M] = lines[0].split(" ").map(Number);
const matrix = [];

for (let i = 1; i <= N; i++) {
  matrix.push(lines[i].split(" "));
}

const Q = parseInt(lines[N + 1]);
const queries = [];
for (let i = N + 2; i < N + 2 + Q; i++) {
  const [row, col, size] = lines[i].split(" ").map(Number);
  queries.push({ row, col, size });
}

function rotateSubMatrix(mat, row, col, size) {
  // Viết code tại đây
  const sub = [];
  for (let i = 0; i < size; i++) {
    sub.push([]);
    for (let j = 0; j < size; j++) {
      sub[i].push(mat[row + i][col + j]);
    }
  }

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      mat[row + j][col + size - 1 - i] = sub[i][j];
    }
  }
  return mat;
}

function printMatrix(mat, label) {
  console.log(label);
  mat.forEach((row) => console.log(row.join(" ")));
  console.log();
}

printMatrix(matrix, "Ma trận gốc:");

for (const { row, col, size } of queries) {
  console.log(`Xoay (${row},${col}) size ${size}x${size}:`);
  rotateSubMatrix(matrix, row, col, size);
  printMatrix(matrix, "Sau khi xoay:");
}

console.log(matrix);

[
  [ 'K', 'F', 'A', 'D', 'E' ],
  [ 'L', 'H', 'G', 'I', 'J' ],
  [ 'M', 'C', 'B', 'N', 'O' ],
  [ 'P', 'Q', 'R', 'S', 'T' ]
]