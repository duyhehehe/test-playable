// Bài dự phòng

/**
 * WORD SEARCH PUZZLE
 *
 * Cho bảng chữ cái N×M và danh sách từ cần tìm.
 * Tìm tất cả vị trí xuất hiện của mỗi từ trong bảng.
 * Từ có thể nằm theo 8 hướng: ngang, dọc, chéo (kể cả đảo ngược).
 *
 * Input:
 *   Dòng 1: N M (kích thước bảng)
 *   N dòng tiếp: M chữ cái (viết hoa)
 *   Dòng cuối: danh sách từ cần tìm, cách nhau bởi dấu cách
 *
 * Output: Mỗi từ + danh sách vị trí tìm thấy.
 *
 * Độ phức tạp: O(N × M × L) với L = độ dài từ dài nhất.
 */

const input = `
5 5
S T A R S
T C A B D
A R E A L
B D E P Q
X Y Z W V
STAR AREA BIRD TEST XYZ
`.trim();

const lines = input.split("\n").map((l) => l.trim());
const [N, M] = lines[0].split(" ").map(Number);
const grid = [];

for (let i = 1; i <= N; i++) {
  grid.push(lines[i].split(" "));
}

const words = lines[N + 1].split(" ");

function searchWord(grid, word) {
  // 8 hướng: trên, dưới, trái, phải, 4 chéo
  const dirs = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [-1, 1], [1, -1], [1, 1],
  ];
  const dirNames = [
    "len", "xuong", "trai", "phai",
    "cheo-len-trai", "cheo-len-phai", "cheo-xuong-trai", "cheo-xuong-phai",
  ];

  const N = grid.length, M = grid[0].length;
  const results = [];
  const firstChar = word[0];

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < M; c++) {
      if (grid[r][c] !== firstChar) continue;

      for (let d = 0; d < 8; d++) {
        const [dr, dc] = dirs[d];
        let found = true;

        for (let k = 1; k < word.length; k++) {
          const nr = r + dr * k;
          const nc = c + dc * k;
          if (nr < 0 || nr >= N || nc < 0 || nc >= M) { found = false; break; }
          if (grid[nr][nc] !== word[k]) { found = false; break; }
        }

        if (found) {
          const path = [];
          for (let k = 0; k < word.length; k++) {
            path.push(`(${r + dr * k},${c + dc * k})`);
          }
          results.push(`${word} ${path.join(" ")}`);
        }
      }
    }
  }

  return results;
}

// === CHẠY ===
console.log("=== WORD SEARCH ===\n");
console.log("Bảng:");
grid.forEach((row) => console.log(row.join(" ")));
console.log(`\nTừ cần tìm: ${words.join(", ")}\n`);

console.log("--- Kết quả ---");
for (const word of words) {
  const found = searchWord(grid, word);
  if (found.length === 0) {
    console.log(`${word}: không tìm thấy`);
  } else {
    found.forEach((s) => console.log(s));
  }
}

console.log(searchWord(grid, "BA"));



