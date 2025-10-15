export const addRandomTile = (board) => {
  const empty = [];
  board.forEach((row, i) =>
    row.forEach((v, j) => v === 0 && empty.push([i, j]))
  );
  if (!empty.length) return board;
  const [x, y] = empty[Math.floor(Math.random() * empty.length)];
  board[x][y] = Math.random() < 0.9 ? 2 : 4;
  return board;
};

const slide = (row) => {
  const arr = row.filter((v) => v);
  while (arr.length < 4) arr.push(0);
  return arr;
};

const combine = (row, scoreObj) => {
  for (let i = 0; i < 3; i++) {
    if (row[i] !== 0 && row[i] === row[i + 1]) {
      row[i] *= 2;
      scoreObj.value += row[i];
      row[i + 1] = 0;
    }
  }
  return slide(row);
};

const transpose = (matrix) => {
  return matrix[0].map((_, i) => matrix.map((row) => row[i]));
};

export const moveLeft = (board, scoreObj) => {
  return board.map((r) => combine(slide(r), scoreObj));
};

export const moveRight = (board, scoreObj) => {
  return board.map((r) => combine(slide(r.reverse()), scoreObj).reverse());
};

export const moveUp = (board, scoreObj) => {
  let newBoard = transpose(board);
  newBoard = moveLeft(newBoard, scoreObj);
  return transpose(newBoard);
};

export const moveDown = (board, scoreObj) => {
  let newBoard = transpose(board);
  newBoard = moveRight(newBoard, scoreObj);
  return transpose(newBoard);
};

