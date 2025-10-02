let currentMode = 'black'; // default mode
const grid = document.getElementById('grid');

function createGrid(size) {
  grid.innerHTML = ''; // Clear previous squares

  const totalSquares = size * size;
  const squareSize = 960 / size; // each square width & height

  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    grid.appendChild(square);
  }
}

// Create default 16x16 grid
createGrid(16);

grid.addEventListener('mouseover', (e) => {
  if (!e.target.classList.contains('square')) return;

  if (currentMode === 'black') {
    e.target.style.backgroundColor = 'black';
  }

  if (currentMode === 'rainbow') {
    const randomColor = `rgb(${Math.floor(Math.random()*256)}, 
                            ${Math.floor(Math.random()*256)}, 
                            ${Math.floor(Math.random()*256)})`;
    e.target.style.backgroundColor = randomColor;
  }

  if (currentMode === 'shading') {
    let currentOpacity = Number(e.target.dataset.opacity) || 0;
    if (currentOpacity < 1) currentOpacity += 0.1;
    e.target.dataset.opacity = currentOpacity;
    e.target.style.backgroundColor = `rgba(0,0,0,${currentOpacity})`;
  }
});


const resizeBtn = document.getElementById('resize');

resizeBtn.addEventListener('click', () => {
  let newSize = prompt("Enter new grid size (max 100):");
  newSize = Number(newSize);

  // Validate input
  if (newSize > 100) newSize = 100;
  if (newSize < 1) newSize = 16; // default fallback

  createGrid(newSize);
});


const rainbowBtn = document.getElementById('rainbowMode');
const shadingBtn = document.getElementById('shadingMode');
const blackBtn = document.getElementById('blackMode');

blackBtn.addEventListener('click', () => {
  currentMode = 'black';
});

rainbowBtn.addEventListener('click', () => {
  currentMode = 'rainbow';
});

shadingBtn.addEventListener('click', () => {
  currentMode = 'shading';
});

const clearBtn = document.getElementById('clear');

clearBtn.addEventListener('click', () => {
  const squares = document.querySelectorAll('.square');
  squares.forEach(square => {
    square.style.backgroundColor = 'white';  // reset color
    square.dataset.opacity = 0;              // reset shading mode opacity
  });
});
