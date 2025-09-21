const gridSize = 10;
const words = ["JAVASCRIPT", "HTML", "CSS", "REACT", "NODE", "MONGO", "EXPRESS","AMGULAR","VUE","PYTHON"];
const wordSearch = document.getElementById("word-search");
const wordList = document.getElementById("words");

let selectedCells = [];
let selectedIndices = [];

// Create word list in HTML
words.forEach(word => {
    const li = document.createElement("li");
    li.textContent = word;
    wordList.appendChild(li);
});

// Create empty grid
let grid = [];
for (let i = 0; i < gridSize * gridSize; i++) {
    grid.push("");
}

// Function to place words in the grid
function placeWords() {
    words.forEach(word => {
        let placed = false;
        while (!placed) {
            const direction = Math.random() < 0.5 ? "H" : "V";
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * gridSize);
            if (canPlaceWord(word, row, col, direction)) {
                for (let i = 0; i < word.length; i++) {
                    const index = direction === "H" ? row * gridSize + col + i : (row + i) * gridSize + col;
                    grid[index] = word[i];
                }
                placed = true;
            }
        }
    });

    // Fill empty cells with random letters
    for (let i = 0; i < grid.length; i++) {
        if (!grid[i]) {
            grid[i] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        }
    }
}

function canPlaceWord(word, row, col, direction) {
    if (direction === "H" && col + word.length > gridSize) return false;
    if (direction === "V" && row + word.length > gridSize) return false;

    for (let i = 0; i < word.length; i++) {
        const index = direction === "H" ? row * gridSize + col + i : (row + i) * gridSize + col;
        if (grid[index] && grid[index] !== word[i]) return false;
    }
    return true;
}

// Render grid
function renderGrid() {
    wordSearch.innerHTML = "";
    grid.forEach((letter, index) => {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = index;
        cell.textContent = letter;
        wordSearch.appendChild(cell);
    });
}

// Handle selection
wordSearch.addEventListener("click", e => {
    if (!e.target.classList.contains("cell")) return;

    const index = parseInt(e.target.dataset.index);
    if (!selectedIndices.includes(index)) {
        selectedCells.push(e.target);
        selectedIndices.push(index);
        e.target.classList.add("selected");
        checkSelection();
    } else {
        // Deselect
        const idx = selectedIndices.indexOf(index);
        selectedCells[idx].classList.remove("selected");
        selectedCells.splice(idx, 1);
        selectedIndices.splice(idx, 1);
    }
});

function checkSelection() {
    const selectedWord = selectedCells.map(cell => cell.textContent).join("");
    const reversedWord = selectedWord.split("").reverse().join("");

    words.forEach((word, i) => {
        if (selectedWord === word || reversedWord === word) {
            // Word found
            selectedCells.forEach(cell => cell.classList.add("found"));
            document.querySelectorAll("#words li")[i].classList.add("found");
            selectedCells = [];
            selectedIndices = [];
        }
    });
}

// Initialize game
placeWords();
renderGrid();
