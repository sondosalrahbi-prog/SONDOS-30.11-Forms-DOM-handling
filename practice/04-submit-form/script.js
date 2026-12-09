// Task 4: submitForm (Easy)
// Handle the form submit without a page reload.
//
// - Listen for "submit" on the form.
// - Call event.preventDefault().
// - Show "Thank you, " and the name.
//
// Expected result:
// Type "Sara" and press Enter: "Thank you, Sara".
// The page does not reload.

// your code
const form = document.querySelector("#form");
const name = document.querySelector("#name");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    message.textContent = `Thank you, ${name.value}`;
});