const search = document.getElementById("search");

const products = document.querySelectorAll(".product");

search.addEventListener("keyup", function (event) {

    const enteredValue = event.target.value.toUpperCase();

    for (let count = 0; count < products.length; count++) {

        const productName =
            products[count].querySelector("h1").textContent;

        if (productName.toUpperCase().indexOf(enteredValue) < 0) {

            products[count].style.display = "none";

        }

        else {

            products[count].style.display = "block";

        }

    }

});