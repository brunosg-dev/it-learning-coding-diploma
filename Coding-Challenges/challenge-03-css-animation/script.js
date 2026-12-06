/* ==============================
   01. Reveal on Scroll
================================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});

/* ==============================
   02. Hero Slider
================================= */

// combining three concepts: arrays, objects, and variables.
const slides = [
    {
        title: "Designed to Move.",
        subtitle: "Where creativity meets digital experience."
    },
    {
        title: "Built to Inspire.",
        subtitle: "Turning ideas into meaningful experiences."
    },
    {
        title: "Created to Connect.",
        subtitle: "Bringing people and technology together."
    }
];

let currentSlide = 0;

//Now we need to select the elements present in our HTML.

const heroTitle = document.querySelector(".hero-content h1");
const heroSubtitle = document.querySelector(".hero-content p");

const prevButton = document.querySelector(".slider-arrow.prev");
const nextButton = document.querySelector(".slider-arrow.next");

const dots = document.querySelectorAll(".slider-dots .dot");

const heroContent = document.querySelector(".hero-content");

//Now, let's create the function responsible for updating the content.

/*Logic in natural language
Receive the index of the slide you want to display. Find the corresponding object within the array. 
Replace the title and subtitle with the values ​​from that object. Remove the 'active' class from all dots, 
and add this class only to the dot corresponding to the current slide. */

function showSlide(index) {

    currentSlide = index;

    heroTitle.textContent = slides[index].title;
    heroSubtitle.textContent = slides[index].subtitle;

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    dots[index].classList.add("active");

    // Restart CSS animation
    heroContent.classList.remove("animate");

    void heroContent.offsetWidth;

    heroContent.classList.add("animate");
}


//Now let's connect the function to the buttons.

nextButton.addEventListener("click", () => {

    if (currentSlide === slides.length - 1) {
        showSlide(0);
    } else {
        showSlide(currentSlide + 1);
    }

});

prevButton.addEventListener("click", () => {

    if (currentSlide === 0) {
        showSlide(slides.length - 1);
    } else {
        showSlide(currentSlide - 1);
    }

});

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showSlide(index);
    });

});

/* ==============================
   03. Mobile Navigation
================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const navigationLinks = document.querySelectorAll(".navigation a");

function closeMenu() {
    menuToggle.classList.remove("active");
    navigation.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

navigationLinks.forEach((link) => {

    link.addEventListener("click", closeMenu);

});

/*automatically closes a mobile navigation menu when a user widens their browser window past 1025 pixels. 
It prevents a mobile drawer or hamburger menu from staying stuck open if the screen switches to a desktop layout */

const desktopScreen = window.matchMedia("(min-width: 1025px)");

desktopScreen.addEventListener("change", (event) => {

    if (event.matches) {
        closeMenu();
    }

});

//allow the user to close the menu by pressing Escape.
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" &&
        navigation.classList.contains("active")) {

        closeMenu();
        menuToggle.focus();

    }

});

document.documentElement.classList.add("js-enabled");