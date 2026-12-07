document.addEventListener("DOMContentLoaded", () => {

    let productDetails = document.getElementById("productDetails");

    let allProducts = JSON.parse(localStorage.getItem("product"));

    let productid = localStorage.getItem("productid");

    if (allProducts && productid) {

        let selectedProduct = allProducts.find((v) => {
            return v.id == productid;
        });

        if (selectedProduct) {

        

            let rev = selectedProduct.reviews;
            let review = "";

            if (rev && rev.length > 0) {

                rev.map((reviews) => {

                    let ratingScore = Math.round(reviews.rating);

                    let hearts = "❤️".repeat(ratingScore) +
                        "🤎".repeat(5 - ratingScore);

                    review += `
                        <div id="reviewss">

                            <p>
                                <b>${reviews.reviewerName || "Anonymous Reviewer"}</b>
                                ${reviews.date || ""}
                            </p>

                            <h3>${hearts}</h3>

                            <p>${reviews.comment || ""}</p>

                        </div>
                    `;

                });

            } else {

                review = `<p>No reviews available</p>`;

            }

        

            productDetails.innerHTML = `

                <div id="box">

                    <div id="boxcontainer">

                        <div id="imagecontainer">
                            <img src="${selectedProduct.thumbnail}"/>
                        </div>

                        <div id="detailscontainer">

                            <h1>${selectedProduct.title}</h1>

                            <p><b>Brand:</b> ${selectedProduct.brand || "Not Available"}</p>

                            <p><b>Category:</b> ${selectedProduct.category}</p>

                            <p><b>Description:</b> ${selectedProduct.description}</p>

                            <h2>Price: &#8377;${Math.round(selectedProduct.price * 99)}</h2>

                            <h2>Rating: ${selectedProduct.rating}</h2>

                            <button id="btn1">Add to Cart</button>

                            <button id="btn2">Back to Home</button>

                            <button id="review">Show Reviews</button>

                        </div>

                    </div>

                    <div id="reviews">

                        <div id="heading">
                            <h2>Customer Reviews</h2>
                        </div>

                        <div id="rating">
                            ${review}
                        </div>

                    </div>

                </div>

            `;

            // Back to Home

            document.getElementById("btn2").addEventListener("click", () => {

                window.location.href = "../home/home.html";

            });


            // Add to Cart

            document.getElementById("btn1").addEventListener("click", () => {

                addingToCart(selectedProduct);

            });


        

            document.getElementById("review").addEventListener("click", () => {

                let rating = document.getElementById("rating");

                let btn = document.getElementById("review");

                rating.classList.toggle("show");

                if (rating.classList.contains("show")) {

                    btn.innerText = "Hide Reviews";

                } else {

                    btn.innerText = "Show Reviews";

                }

            });

        } else {

            productDetails.innerHTML = `<h1>Product is not available</h1>`;

        }

    } else {

        productDetails.innerHTML = `<h1>Product is not found</h1>`;

    }

});




function addingToCart(product) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingProduct = cart.find((v) => {
        return v.id == product.id;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        let newProduct = {
            ...product,
            quantity: 1
        };

        cart.push(newProduct);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added successfully");

}