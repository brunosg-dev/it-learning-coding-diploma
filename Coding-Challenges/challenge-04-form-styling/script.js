/* ========================================
   01. CONTACT MODAL
======================================== */

// Select elements

const contactModal = document.querySelector("#contact-modal");
const openContactBtn = document.querySelector("#open-contact");
const closeContactBtn = document.querySelector("#close-contact");

// Open modal
openContactBtn.addEventListener("click", () => {
    contactModal.showModal();
});

// Close modal

closeContactBtn.addEventListener("click", () => {
    contactModal.close();
});