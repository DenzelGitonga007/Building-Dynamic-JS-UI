// Declare an empty array to store all products for search purposes
let allProducts = [];

// Fetching the products from the api
fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    // Assign the products to the empty array
    allProducts = data;
    console.log(allProducts)
    // Parse the products/data to the displayProducts function
    // to show data in the cards
    displayProducts(data);

    // Target the HTML element
    // document.getElementById("loading").style.display = "none";
    
})
// Error handling
.catch(error => {
    document.getElementById("loading").style.display = "none";
    document.getElementById("error").innerHTML = "Failed to load products";
    console.error(error)
    
})


// Function to loop through the products
function displayProducts(products){
    // Get the target element for displaying the products
    document.getElementById("products").innerHTML = "";

    // Looping through the products
    products.forEach(product => {

        document.getElementById("products").innerHTML += 
        `<div class="col-md-4 mb-4">
        <div class="card h-100 p-3">
        <img src="${product.image}"
        height="200"
        style="object-fit: contain;"
        alt="The product image">


        <h5 class="mt-3">
            ${product.title}
        </h5>

        <p>
            Ksh ${product.price}
        </p>
        </div>
        </div>`
    })
}