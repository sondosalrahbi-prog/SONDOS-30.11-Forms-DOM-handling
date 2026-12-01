// Task 2: emptyCheck (Easy)
// Greet the user, or ask for the name when the input is empty.
//
// - Use trim() on the value.
// - Empty value: "Please type your name".
// - Otherwise: "Hello, " and the name.
//
// Expected result:
// Only spaces and click: "Please type your name".
// "  Omar  " and click: "Hello, Omar".

const input = document.querySelector("#name");
const btn = document.querySelector("#greet");
const message = document.querySelector("#message");

btn.addEventListener("click", () => {
    const empty = input.value.trim();
    if (empty === "") {

        message.textContent = "Please type your name"

    }

    else {

        message.textContent = `Hello, ${input.value} !`
    }

})


// your code
