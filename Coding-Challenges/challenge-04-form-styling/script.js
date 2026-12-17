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

/* ========================================
   02. FORM VALIDATION
======================================== */

// ----------------------------------------
// 02.1 — Select Form Elements
// ----------------------------------------

const contactForm = document.querySelector('#contact-form');

const formFields = contactForm.querySelectorAll(
    'input, select, textarea'
);

const successMessage = document.querySelector('#success-message');


// Track whether the user has attempted to submit the form

let submitted = false;


// ----------------------------------------
// 02.2 — Field Validation Function
// ----------------------------------------

function validateField(field) {

    // Find the field container and error message

    const formGroup = field.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');

    let message = '';


    // Check for empty fields

    if (field.value.trim() === '') {

        message = 'This field is required.';


    // Check for invalid email format

    } else if (field.validity.typeMismatch) {

        message = 'Please enter a valid email address.';

    }


    // Update validation classes

    formGroup.classList.toggle('is-invalid', message !== '');

    formGroup.classList.toggle('is-valid', message === '');


    // Display the validation message

    errorMessage.textContent = message;


    // Update accessibility state

    field.setAttribute('aria-invalid', String(message !== ''));


    // Return validation result

    return message === '';
}


// ----------------------------------------
// 02.3 — Form Submission
// ----------------------------------------

contactForm.addEventListener('submit', (event) => {

    // Prevent default form submission

    event.preventDefault();


    // Activate validation feedback

    submitted = true;

    successMessage.textContent = '';

    let isFormValid = true;


    // Validate all form fields

    formFields.forEach((field) => {

        if (!validateField(field)) {

            isFormValid = false;

        }

    });


    // Stop submission if any field is invalid

    if (!isFormValid) {

        const firstInvalidField = contactForm.querySelector(
            '[aria-invalid="true"]'
        );

        firstInvalidField.focus();

        return;
    }


    // Display success message (simulated submission)

    successMessage.textContent =
        'Thank you! Form validated successfully. This is a demo submission.';


    // Reset all form fields

    contactForm.reset();


    // Remove validation styles and error messages

    formFields.forEach((field) => {

        const formGroup = field.closest('.form-group');

        formGroup.classList.remove('is-valid', 'is-invalid');

        field.removeAttribute('aria-invalid');

        formGroup.querySelector('.error-message').textContent = '';

    });


    // Reset submission state

    submitted = false;

});


// ----------------------------------------
// 02.4 — Real-time Field Validation
// ----------------------------------------

formFields.forEach((field) => {

    field.addEventListener('input', () => {

        // Clear previous success message

        successMessage.textContent = '';


        // Validate fields after the first submission attempt

        if (submitted) {

            validateField(field);

        }

    });

});


/* ========================================
   03. NAVIGATION ACTIONS
======================================== */

// Select the navigation contact link

const navContactBtn = document.querySelector('#nav-contact');


// Open modal from the navigation bar

navContactBtn.addEventListener('click', (event) => {

    event.preventDefault();

    contactModal.showModal();

});