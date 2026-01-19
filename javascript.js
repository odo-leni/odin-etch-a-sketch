const buttonLoad = document.createElement("button");
buttonLoad.textContent = "load grid";
buttonLoad.style.margin = "5px";
buttonLoad.addEventListener("click", (e) => {
  let number = -1;
  while (isNaN(number) || number < 0 || number > 100) {
    number = parseInt(prompt("number of squares per side for the new grid (100 max) ?"));
    if (isNaN(number) || number < 0 || number > 100) {
      alert("The number must be between 1 and 100 maximum!");
    }
  }
  loadGrid(number);
});

document.body.insertBefore(buttonLoad, document.body.firstChild);

function cleanGrid() {
  const container = document.querySelector(".container");
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
}

function randomColorHex() {
  const a = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  const r = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  const g = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  const b = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  return `#${a}${r}${g}${b}`;
}

function loadGrid(size) {
  cleanGrid();

  const container = document.querySelector(".container");
  const itemSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${itemSize}px`;
    square.style.height = `${itemSize}px`;

    square.addEventListener("mouseenter", (e) => {
      e.target.style.backgroundColor = randomColorHex();
      setTimeout(() => {
        e.target.style.backgroundColor = "#fff";
      }, 750);
    });

    container.appendChild(square);
  }
}