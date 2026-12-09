// Task 10: selectCheckbox (Medium)
// Validate a select and a checkbox.
//
// - No city chosen: "Choose a city" in #city-error.
// - Box not ticked: "Accept the terms" in #terms-error.
// - Both correct: show "Registered in " and the city value in #success.
//
// Expected result:
// Submit untouched: two errors.
// Choose Sohar, tick the box: "Registered in Sohar".

// your code
const form = document.querySelector("#form");
const city = document.querySelector("#city");
const terms = document.querySelector("#terms");
const cityError = document.querySelector("#city-error");
const termsError = document.querySelector("#terms-error");
const success = document.querySelector("#success");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    cityError.textContent = "";
    termsError.textContent = "";
    success.textContent = "";

    let isValid = true;

    if (city.value === "") {
        cityError.textContent = "Choose a city";
        isValid = false;
    }

    if (!terms.checked) {
        termsError.textContent = "Accept the terms";
        isValid = false;
    }

    if (isValid) {
        success.textContent = `Registered in ${city.value}`;
    }
});