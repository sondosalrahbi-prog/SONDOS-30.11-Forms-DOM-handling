// Task 8: contactForm (Medium)
// Validate two fields, each with its own error.
//
// - Empty name: "Name is required" in #name-error.
// - Message shorter than 10 characters: "Message is too short" in #message-error.
// - Check both fields on every submit.
// - Both correct: show "Message sent" in #success and reset the form.
//
// Expected result:
// Submit empty: two errors.
// Correct data: no errors, "Message sent", empty fields.

// your code
const form = document.querySelector("#form");
const name = document.querySelector("#name");
const text = document.querySelector("#text");
const nameError = document.querySelector("#name-error");
const messageError = document.querySelector("#message-error");
const success = document.querySelector("#success");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    nameError.textContent = "";
    messageError.textContent = "";
    success.textContent = "";

    let isValid = true;

    if (name.value.trim() === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    }

    if (text.value.trim().length < 10) {
        messageError.textContent = "Message is too short";
        isValid = false;
    }

    if (isValid) {
        success.textContent = "Message sent";
        form.reset();
    }
});