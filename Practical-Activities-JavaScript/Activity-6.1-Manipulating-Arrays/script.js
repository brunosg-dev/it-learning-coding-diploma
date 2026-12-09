// ===== DATA & STATE =====

const array = [];

// ===== DOM SELECTION =====

// Inputs
const elementInput = document.querySelector("#elementInput");
const indexInput = document.querySelector("#indexInput");

// Buttons
const addLast = document.querySelector("#addLast");
const addFirst = document.querySelector("#addFirst");
const removeLast = document.querySelector("#removeLast");
const removeFirst = document.querySelector("#removeFirst");
const removeIndex = document.querySelector("#removeIndex");

//display
const arrayElements = document.querySelector("#arrayElements");
const arrayLength = document.querySelector("#arrayLength");

// ===== FUNCTIONS =====

function addLastElement() {
    const value = elementInput.value.trim();

    if (value === "") {
        alert("Please enter a valid element.");
        return;
    }
    array.push(value);
    displayArray();
    elementInput.value = "";
}

function addFirstElement() {
    const value = elementInput.value.trim();

    if (value === "") {
        alert("Please enter a valid element.");
        return;
    }
    array.unshift(value);
    displayArray();
    elementInput.value = "";
}

function removeLastElement() {
    array.pop();
    displayArray();
}

function removeFirstElement() {
    array.shift();
    displayArray();
}

function removeIndexElement() {
    const index = Number(indexInput.value);

    array.splice(index, 1);

    displayArray();
}

//This function ensures that, whenever we update the interface, the previous content is removed to avoid duplication.
function displayArray() {
    arrayElements.innerHTML = "";

    array.forEach((element, index) => {
        const item = document.createElement("div");

        item.classList.add("array-item");
        item.textContent = `Index ${index}: ${element}`;

        arrayElements.appendChild(item);
    });

    arrayLength.textContent = array.length;
}

// ===== EVENT LISTENERS =====

addLast.addEventListener("click", addLastElement);
addFirst.addEventListener("click", addFirstElement);
removeLast.addEventListener("click", removeLastElement);
removeFirst.addEventListener("click", removeFirstElement);
removeIndex.addEventListener("click", removeIndexElement);

