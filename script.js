const grid = document.getElementById("grid");
const columnInput = document.getElementById("columnInput");
const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");

let draggedColumn = null;

// Create Columns Function
function createColumns(count) {
    grid.innerHTML = "";
    grid.style.gridTemplateColumns = `repeat(${count}, 1fr)`;

    for (let i = 0; i < count; i++) {
        const column = document.createElement("div");
        column.className = "column";
        column.draggable = true;

        column.innerHTML = `
            <h3>Column ${i + 1}</h3>
            <div class="edit-section">
                <input type="text" placeholder="Edit title">
                <input type="color">
                <button class="applyEdit">Apply</button>
            </div>
        `;

        grid.appendChild(column);
    }
}

// Initial Load
createColumns(columnInput.value);

// Increase Columns
increase.addEventListener("click", () => {
    columnInput.value++;
    createColumns(columnInput.value);
});

// Decrease Columns
decrease.addEventListener("click", () => {
    if (columnInput.value > 1) {
        columnInput.value--;
        createColumns(columnInput.value);
    }
});

// Manual Input Change
columnInput.addEventListener("change", () => {
    if (columnInput.value >= 1) {
        createColumns(columnInput.value);
    }
});

// Edit Title and Color
document.addEventListener("click", function(e) {
    if (e.target.classList.contains("applyEdit")) {
        const column = e.target.closest(".column");
        const titleInput = column.querySelector("input[type='text']");
        const colorInput = column.querySelector("input[type='color']");

        if (titleInput.value.trim() !== "") {
            column.querySelector("h3").textContent = titleInput.value;
        }

        column.style.backgroundColor = colorInput.value;
    }
});

// Drag Start
document.addEventListener("dragstart", function(e) {
    if (e.target.classList.contains("column")) {
        draggedColumn = e.target;
    }
});

// Allow Drop
document.addEventListener("dragover", function(e) {
    e.preventDefault();
});

// Drop and Reorder
document.addEventListener("drop", function(e) {
    if (e.target.classList.contains("column")) {
        const targetColumn = e.target;
        grid.insertBefore(draggedColumn, targetColumn);
    }
});