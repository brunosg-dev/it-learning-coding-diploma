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

document.documentElement.classList.add("js-enabled");