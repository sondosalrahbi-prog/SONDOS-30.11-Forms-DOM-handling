// Task 1: readName (Easy)
// Greet the user with the name from the input.
//
// - Read the value inside the click listener.
// - The message is "Hello, " and the name.
//
// Expected result:
// Type "Aisha" and click: "Hello, Aisha".


const input = document.querySelector("#name");
const btn = document.querySelector("#greet");
const message = document.querySelector("#message");

btn.addEventListener("click", ()=> {
    const name = input.value.trim();
    message.textContent = `Hello, ${name} !`
})


// your code -- 
