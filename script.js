<h1>Hello!</h1>
// Expense Form Validation
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (event) {

            const amount = document.querySelector(
                'input[name="amount"]'
            );

            if (amount && Number(amount.value) <= 0) {
                event.preventDefault();
                alert("Please enter a valid amount!");
            }

        });
    }

    console.log("Expense Tracker Dashboard Loaded!");

});
