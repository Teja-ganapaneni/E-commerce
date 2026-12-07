
let product = [];



function fetchingData() {

    fetch("https://dummyjson.com/products")
        .then(response => response.json())
        .then(data => {

            product = data.products;

            localStorage.setItem("product", JSON.stringify(product));

            displayProducts(product);

            displayCategories(product);

        })
        .catch(error => console.log(error));

}

fetchingData();




function displayProducts(prod) {

    let out = "";

    prod.forEach((val) => {

        out += `
            <main>

                <img src="${val.thumbnail}" alt="product image">

                <h2 id="title">${val.title}</h2>

                <div id="product-info">

                    <h3>Rating: ${val.rating}</h3>

                    <h3>
                        Price:
                        <i class="fa-solid fa-indian-rupee-sign"></i>
                        ${Math.round(val.price * 100)}
                    </h3>

                    <h3>Stock: ${val.stock}</h3>

                    <button id="btn" onclick="viewDetails(${val.id})">
                        Details
                    </button>

                </div>

            </main>
        `;

    });

    document.getElementById("product").innerHTML = out;

}




function displayCategories(prod) {

    let categoryMap = new Map();

    prod.forEach(element => {

        categoryMap.set(element.category, element.category);

    });

    console.log(categoryMap);

    let categoryHTML = "";

    categoryMap.forEach((value, key) => {

        categoryHTML += `
            <div class="category-card"
                 onclick="filterCategory('${key}')">

                <h3>${value}</h3>

            </div>
        `;

    });

    document.getElementById("category").innerHTML = `

        <h1>Categories</h1>

        <div id="categoryContainer">

            ${categoryHTML}

        </div>

    `;

}



function filterCategory(category) {

    let filteredProducts = product.filter((val) => {

        return val.category === category;

    });

    displayProducts(filteredProducts);

    document.getElementById("product").style.display = "flex";

    document.getElementById("container7").style.display = "none";

}




document.getElementById("searchProduct").addEventListener("input", (e) => {

    let searchvalue = e.target.value.toLowerCase();

    let FilterProduct = product.filter((val) => {

        return val.title.toLowerCase().includes(searchvalue) ||
               val.category.toLowerCase().includes(searchvalue);

    });

    displayProducts(FilterProduct);

    document.getElementById("product").style.display = "flex";

    document.getElementById("container7").style.display = "none";

});



function viewDetails(id) {

    localStorage.setItem("productid", id);

    window.location.href = "../ProductDetails/detail.html";

}




document.getElementById("prod").addEventListener("click", () => {

    let div2 = document.getElementById("product");

    let container = document.getElementById("container7");

    if (getComputedStyle(div2).display === "none") {

        div2.style.display = "flex";

        container.style.display = "none";

    } else {

        div2.style.display = "none";

        container.style.display = "block";

    }

});
