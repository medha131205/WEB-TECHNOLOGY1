
let products = [];
let cart = [];
let total = 0;

// Load JSON file
fetch("products.json")
.then(response => response.json())
.then(data => {
    products = data;
    displayProducts(products);
})
.catch(error => alert("JSON file not found!"));

// Display products
function displayProducts(data) {
    let fruits = "";
    let vegetables = "";

    data.forEach(p => {
        let card = `
        <div class="card">
            <img src="${p.image}" height="150" width="180">
            <h3>${p.name}</h3>
            <p>Price: ₹${p.price}</p>
            <button onclick="addCart(${p.id})">
            Add to Cart
            </button>
        </div>`;

        if (p.category == "Fruit") {
            fruits += card;
        } else {
            vegetables += card;
        }
    });

    document.getElementById("fruits").innerHTML = fruits;
    document.getElementById("vegetables").innerHTML = vegetables;
}

// Add to cart
function addCart(id) {
    let product = products.find(p => p.id == id);

    cart.push(product);
    displayCart();
}

// Display cart
function displayCart() {
    let output = "";
    total = 0;

    cart.forEach(p => {
        output += `<li>${p.name} - ₹${p.price}</li>`;
        total += p.price;
    });

    document.getElementById("cartItems").innerHTML = output;
    document.getElementById("total").innerHTML = total;
}

// Search products
function searchProduct() {
    let value = document.getElementById("search")
    .value.toLowerCase();

    let result = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    displayProducts(result);
}

// Checkout
function checkout() {
    if (cart.length == 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully! Total: ₹" + total);

        cart = [];
        displayCart();
    }
}
