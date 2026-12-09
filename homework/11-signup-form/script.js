// Task 11: signupForm (Medium)
// Validate a signup form with three fields.
//
// - Name: empty "Name is required", shorter than 2 "Name is too short".
// - Email: empty "Email is required", no "@" or "." "Enter a valid email".
// - Password: empty "Password is required", shorter than 8 "Use at least 8 characters".
// - Check all three fields on every submit. Write one check function per field.
// - All correct: show "Welcome, " and the name in #success, then reset the form.
//
// Expected result:
// Submit empty: three errors.
// Correct data: no errors, welcome message, empty fields.

// your code


const form = document.querySelector("#form");
const name = document.querySelector("#name");
const email = document.querySelector("#email");
const password = document.querySelector("#password");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const success = document.querySelector("#success");

function checkName() {
    nameError.textContent = "";

    if (name.value.trim() === "") {
        nameError.textContent = "Name is required";
        return false;
    } else if (name.value.trim().length < 2) {
        nameError.textContent = "Name is too short";
        return false;
    }

    return true;
}

function checkEmail() {
    emailError.textContent = "";

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        return false;
    } else if (!email.value.includes("@") || !email.value.includes(".")) {
        emailError.textContent = "Enter a valid email";
        return false;
    }

    return true;
}

function checkPassword() {
    passwordError.textContent = "";

    if (password.value === "") {
        passwordError.textContent = "Password is required";
        return false;
    } else if (password.value.length < 8) {
        passwordError.textContent = "Use at least 8 characters";
        return false;
    }

    return true;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    success.textContent = "";

    const validName = checkName();
    const validEmail = checkEmail();
    const validPassword = checkPassword();

    if (validName && validEmail && validPassword) {
        success.textContent = `Welcome, ${name.value.trim()}`;
        form.reset();
    }
});