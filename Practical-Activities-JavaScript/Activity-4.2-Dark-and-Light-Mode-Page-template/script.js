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
    toggleButton.classList.toggle("dark-mode");
    if (bodyElement.classList.contains("dark-mode")) {
        toggleButton.textContent = "Switch to Light Mode";
    } else {
        toggleButton.textContent = "Switch to Dark Mode";
    }
};

toggleButton.addEventListener("click", function () {
    toggleMode();
});