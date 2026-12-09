// Task 9: ageRange (Medium)
// Only ages from 16 to 60 can join.
//
// - Empty: "Age is required".
// - Convert the value with Number().
// - Below 16 or above 60: "Age must be between 16 and 60".
// - Correct: show "Welcome" in #success.
//
// Expected result:
// 15: error. 16: "Welcome". 61: error.

// your code
const form = document.querySelector("#form");
const age = document.querySelector("#age");
const error = document.querySelector("#error");
const success = document.querySelector("#success");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    error.textContent = "";
    success.textContent = "";

    const value = Number(age.value);

    if (age.value === "") {
        error.textContent = "Age is required";

    } else if (value < 16 || value > 60) {
        error.textContent = "Age must be between 16 and 60";

    } else {
        success.textContent = "Welcome";
    }
});