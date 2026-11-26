// PRODUCTS....

let productsContainer = document.getElementById("productsContainer");

let productDetails = document.getElementById("productDetails");

let cart = [];

let cartContainer = document.getElementById("cartContainer");

let cartTotal = document.getElementById("cartTotal");

fetch("https://fakestoreapi.com/products")

    .then(function (response) {
        return response.json()
    })


    .then(function (data) {

        let productHTML = data.map(function (product) {
            return `
        <div class="product-card">

            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>

            <div class="product-info">
                <h3>${product.title}</h3>

                <p class="product-category">
                    ${product.category}
                </p>

                <p class="product-rating">
                    ⭐ ${product.rating.rate} (${product.rating.count} Reviews)
                </p>

                <h4>$${product.price}</h4>

                <div class="product-buttons">

                <button class="product-btn" data-id="${product.id}">
                    View Details
                </button>

                <button class="add-cart-btn" data-id="${product.id}">
                   🛒 Add To Cart
                </button>

                </div>
            </div>

        </div>
    `;
        });

        productsContainer.innerHTML = productHTML.join("");

        // SHOW CART

        function showCart() {

            let cartHTML = cart.map(function (product) {

                return `
                <div class = "cart-item">
                <h3>${product.title}</h3>
                <p>${product.price}</p>
                <p> Quantity: ${product.quantity}</p>

                <button class= "remove-btn" data-id= "${product.id}">Remove</button>
                </div>
                `
            });

            cartContainer.innerHTML = cartHTML.join("")

let total = cart.reduce(function(sum, product){

    return sum + (product.price * product.quantity);
}, 0)

cartTotal.innerHTML = `Total: $${total.toFixed(2)}`
        }

        // REMOVE PRODUCT

        cartContainer.addEventListener("click", function (event) {

            if (event.target.classList.contains("remove-btn")) {

                let productId = event.target.getAttribute("data-id");

                cart = cart.filter(function (product) {
                    return product.id != productId;
                });

                showCart();
            }
        });


        productsContainer.addEventListener("click", function (event) {

            //VIEW DETAILS

            if (event.target.classList.contains("product-btn")) {

                let productId = event.target.getAttribute("data-id");

                console.log(productId);

                let selectedProduct = data.find(function (product) {

                    return product.id == productId

                })

                console.log(selectedProduct)


                // POP UP 

                productDetails.style.display = "flex";

                document.getElementById("productsContent").classList.add("blur-background");


                productDetails.innerHTML = `

                <button class="close-btn" id="closeBtn">&times;</button>

                <div class = "details-content">

                <img src= "${selectedProduct.image}" alt= "${selectedProduct.title}">

                <div>

                <h2>${selectedProduct.title}</h2>

                <p>${selectedProduct.description}</p>

                <p>${selectedProduct.category}</p>

                <h3>${selectedProduct.price}</h3>

                <p>⭐ ${selectedProduct.rating.rate}</p>

                <p> ⭐ (${selectedProduct.rating.count} Reviews)</p>

                </div>

                </div>
                `;

                let closeBtn = document.getElementById("closeBtn");


                closeBtn.addEventListener("click", function () {

                    productDetails.style.display = "none";

                    document.getElementById("productsContent").classList.remove("blur-background");


                });

            }

            // ADD TO CART

            if (event.target.classList.contains("add-cart-btn")) {

                let productId = event.target.getAttribute("data-id");

                console.log(productId);

                let selectedProduct = data.find(function (product) {

                    return product.id == productId;

                });

                let existingProduct = cart.find(function (product) {

                    return product.id == productId
                })

                if (existingProduct) {
                    existingProduct.quantity++;
                }

                else {
                    selectedProduct.quantity = 1;

                    cart.push(selectedProduct)
                }

                showCart()

                // console.log(cart);
            };

        });
    });

// ESCAPE KEY TO CLOSE POPUP

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {

        productDetails.style.display = "none";

        document.getElementById("productsContent").classList.remove("blur-background");
    };
});

productDetails.addEventListener("click", function (event) {

    if (event.target === productDetails) {

        productDetails.style.display = "none";

        document.getElementById("productsContent").classList.remove("blur-background");

    }

});