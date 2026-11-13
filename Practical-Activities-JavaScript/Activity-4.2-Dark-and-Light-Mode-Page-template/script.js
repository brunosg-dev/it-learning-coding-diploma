let toggleButton = document.querySelector("#toggleButton");
let bodyElement = document.body;
let headerElement = document.querySelector(".page-header");
let cardElements = document.querySelectorAll(".card");

function toggleMode() {
    bodyElement.classList.toggle("dark-mode");
    headerElement.classList.toggle("dark-mode");

    cardElements.forEach(function (card) {
        card.classList.toggle("dark-mode");
    })
};

toggleButton.addEventListener("click", function () {
    toggleMode();
});