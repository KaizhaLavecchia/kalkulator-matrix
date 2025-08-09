function createMatrixInput(containerId, rows, cols) {
  let container = document.getElementById(containerId);
  container.innerHTML = '';
  for (let i = 0; i < rows; i++) {
    let row = document.createElement('div');
    for (let j = 0; j < cols; j++) {
      let input = document.createElement('input');
      input.type = 'number';
      input.className = 'matrix-cell';
      row.appendChild(input);
    }
    container.appendChild(row);
  }
}

function getMatrixValues(containerId) {
  let rows = [];
  let container = document.getElementById(containerId);
  container.childNodes.forEach(row => {
    let values = [];
    row.childNodes.forEach(input => {
      values.push(Number(input.value) || 0);
    });
    rows.push(values);
  });
  return rows;
}

document.getElementById('calculate').addEventListener('click', () => {
  let A = getMatrixValues('matrixA');
  let B = getMatrixValues('matrixB');
  let op = document.getElementById('operation').value;
  let result = [];

  if (op === 'add') {
    result = A.map((row, i) => row.map((val, j) => val + B[i][j]));
  } else if (op === 'subtract') {
    result = A.map((row, i) => row.map((val, j) => val - B[i][j]));
  } else if (op === 'multiply') {
    let rows = A.length, cols = B[0].length, n = B.length;
    for (let i = 0; i < rows; i++) {
      result[i] = [];
      for (let j = 0; j < cols; j++) {
        let sum = 0;
        for (let k = 0; k < n; k++) {
          sum += A[i][k] * B[k][j];
        }
        result[i][j] = sum;
      }
    }
  }

  let html = '<h2>Hasil</h2><table>';
  result.forEach(row => {
    html += '<tr>' + row.map(val => `<td>${val}</td>`).join('') + '</tr>';
  });
  html += '</table>';
  document.getElementById('result').innerHTML = html;
});

// Buat input awal (misalnya matriks 3x3)
createMatrixInput('matrixA', 3, 3);
createMatrixInput('matrixB', 3, 3);
