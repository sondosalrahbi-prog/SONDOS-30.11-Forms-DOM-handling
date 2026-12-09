// Task 3: addNumbers (Easy)
// Show the sum of two inputs.
//
// - Convert both values with Number().
//
// Expected result:
// 5 and 10, then click: "Total: 15".

// your code



const first = document.querySelector("#first");
const second = document.querySelector("#second");
const add = document.getElementById("add");
const total = document.querySelector("#total");

add.addEventListener("click", () => {
    const sum = Number(first.value) + Number(second.value);

    total.textContent = `Total: ${sum}`;
});