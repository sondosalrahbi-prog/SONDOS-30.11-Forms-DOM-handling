// Task 7: checkEmail (Medium)
// Validate an email address.
//
// - Empty: "Email is required".
// - No "@" or no ".": "Enter a valid email".
// - Correct: show "Subscribed" in #success and empty the form with reset().
//
// Expected result:
// "sara": "Enter a valid email".
// "sara@mail.com": "Subscribed" and an empty input.

// your code
const form = document.querySelector("#form");
const email = document.querySelector("#email");
const error = document.querySelector("#error");
const success = document.querySelector("#success");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    error.textContent = "";
    success.textContent = "";

    const value = email.value.trim();

    if (value === "") {
        error.textContent = "Email is required";

    } else if (!value.includes("@") || !value.includes(".")) {
        error.textContent = "Enter a valid email";

    } else {
        success.textContent = "Subscribed";
        form.reset();
    }
});