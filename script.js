// ============================================
//  FORTUNE GENERATOR
// ============================================
var fortunes = [
    "will totally rocking the Cozy Paw Hoodie this season!",
    "will looks unstoppable in our orange juice Bandana!",
    "was born to wear our Rainbow raincoat!",
    "is ready to chill in our Weekend Knit Sweater."
];

function generateFortune() {
    var nameInput   = document.getElementById("petName");
    var errorBox    = document.getElementById("fortune-error");
    var resultBox   = document.getElementById("fortune-result");
    var name        = nameInput.value.trim();

    // Clear previous messages
    errorBox.textContent  = "";
    resultBox.textContent = "";

    if (!name) {
        errorBox.textContent = "🐾 Please enter your dog's name first!";
        nameInput.focus();
        return;
    }

    var randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    resultBox.textContent = "\"" + name + " " + randomFortune + "\"";

    // Re-trigger animation by cloning the element
    resultBox.classList.remove("fortune-result");
    void resultBox.offsetWidth; // reflow
    resultBox.classList.add("fortune-result");
}

// Allow pressing Enter inside the input to generate
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("petName").addEventListener("keydown", function (e) {
        if (e.key === "Enter") generateFortune();
    });
});


// ============================================
//  PRODUCTS
// ============================================
var products = [
    { id: 1, name: "I WOOF YOU Bandana",         price: 25.00, image: "assets/I-love-You-Pet-Bandana.jpg" },
    { id: 2, name: "Smiley Cute Plaid Shirt",     price: 28.00, image: "assets/smiley-cute-plaid-shirt.jpg" },
    { id: 3, name: "Pink Flower Puffer Harness",  price: 22.00, image: "assets/Mosaic-pink-flower-puffer-print-arnes.jpg" },
    { id: 4, name: "Animal Print Pup Sweater",    price: 30.00, image: "assets/animal-print-pup sweater.jpg" },
    { id: 5, name: "Sunshine Raincoat Jacket",    price: 35.50, image: "assets/Sunshine-Pup-Raincoat.jpg" },
    { id: 6, name: "Color Pop Stripes Bandana",   price: 15.00, image: "assets/Color-Pop-Stripes-Bandana.jpg" },
    { id: 7, name: "Minty Pup Harness",           price: 32.00, image: "assets/Minty-Pup-Harness.jpg" },
    { id: 8, name: "Cloudy Cuddles Sweater",      price: 18.00, image: "assets/Cloudy-Cuddles-Sweater.jpg" }
];

var cart = [];

function validatewithRegExp(pattern, value) {
    return pattern.test(value);
}

function calculateTotals(cart) {
    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].quantity;
    }
    var tax   = subtotal * 0.13;
    var total = subtotal + tax;
    return { subtotal: subtotal, tax: tax, total: total };
}

function displayProducts() {
    var container = document.getElementById("products-container");
    container.innerHTML = "";
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        container.innerHTML +=
            "<div class='product'>" +
                "<img src='" + product.image + "' alt='" + product.name + "'>" +
                "<h3>" + product.name + "</h3>" +
                "<p>$" + product.price.toFixed(2) + "</p>" +
                "<input type='number' min='0' value='0' id='qty-" + product.id + "'>" +
                "<button onclick='addToCart(" + product.id + ")'>Add to Cart</button>" +
            "</div>";
    }
}

displayProducts();

function addToCart(id) {
    var quantity = parseInt(document.getElementById("qty-" + id).value);
    var product  = null;
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { product = products[i]; break; }
    }
    var existingIndex = cart.findIndex(function (item) { return item.id === id; });
    if (quantity <= 0) {
        if (existingIndex !== -1) cart.splice(existingIndex, 1);
    } else {
        if (existingIndex !== -1) {
            cart[existingIndex].quantity = quantity;
        } else {
            cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: quantity });
        }
    }
    updateCart();
}

function updateCart() {
    var cartContainer = document.getElementById("cart-container");
    cartContainer.innerHTML = "";
    if (cart.length === 0) {
        cartContainer.innerHTML = "Your cart is empty.";
        return;
    }
    for (var i = 0; i < cart.length; i++) {
        var item      = cart[i];
        var lineTotal = item.price * item.quantity;
        cartContainer.innerHTML += "<p>" + item.name + "<br>" + item.quantity + " x $" + item.price.toFixed(2) + " = $" + lineTotal.toFixed(2) + "</p>";
    }
    var totals = calculateTotals(cart);
    cartContainer.innerHTML +=
        "<hr>" +
        "<p>Subtotal: $" + totals.subtotal.toFixed(2) + "</p>" +
        "<p>HST (13%): $" + totals.tax.toFixed(2) + "</p>" +
        "<h3>Total: $" + totals.total.toFixed(2) + "</h3>";
}

function processCheckout() {
    var form        = document.forms["checkout-form"];
    var fullName    = form["fullName"].value.trim();
    var email       = form["email"].value.trim();
    var phone       = form["phone"].value.trim();
    var postal      = form["postal"].value.trim();
    var messageArea = document.getElementById("messageArea");
    messageArea.innerHTML = "";

    var errors = [];

    if (fullName.length < 2) errors.push("Invalid Name");

    var emailPattern  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!validatewithRegExp(emailPattern, email)) errors.push("Invalid Email Address");

    var phonePattern  = /^(\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4}$/;
    if (!validatewithRegExp(phonePattern, phone)) errors.push("Invalid Phone Number");

    var postalPattern = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
    if (!validatewithRegExp(postalPattern, postal)) errors.push("Invalid Postal Code");

    if (cart.length === 0) errors.push("Cart is empty");

    if (errors.length > 0) {
        messageArea.innerHTML = errors.join("<br>");
        return false;
    }

    generateReceipt(fullName, email, phone, postal);
    form.reset();
    return false;
}

function generateReceipt(fullName, email, phone, postal) {
    var receiptContainer = document.getElementById("receipt-container");
    var receiptNumber    = Math.floor(Math.random() * 1000000);
    var now              = new Date();
    var totals           = calculateTotals(cart);
    var receiptHTML      = "";

    receiptHTML += "<h2>Receipt #" + receiptNumber + "</h2>";
    receiptHTML += "<p>Date: " + now.toLocaleString() + "</p>";
    receiptHTML += "<h3>Customer Information</h3>";
    receiptHTML += "<p>" + fullName + "<br>" + email + "<br>" + phone + "<br>" + postal + "</p>";
    receiptHTML += "<h3>Order Details</h3><table border='1'><tr><th>Product</th><th>Quantity</th><th>Unit Price</th><th>Line Total</th></tr>";

    for (var i = 0; i < cart.length; i++) {
        var item      = cart[i];
        var lineTotal = item.price * item.quantity;
        receiptHTML += "<tr><td>" + item.name + "</td><td>" + item.quantity + "</td><td>$" + item.price.toFixed(2) + "</td><td>$" + lineTotal.toFixed(2) + "</td></tr>";
    }

    receiptHTML += "</table>";
    receiptHTML += "<p><strong>Subtotal:</strong> $" + totals.subtotal.toFixed(2) + "</p>";
    receiptHTML += "<p><strong>HST:</strong> $" + totals.tax.toFixed(2) + "</p>";
    receiptHTML += "<h3>Total: $" + totals.total.toFixed(2) + "</h3>";
    receiptHTML += "<p>Thank you for your purchase! 🐾</p>";
    receiptHTML += "<button onclick='startNewOrder()'>Start New Order</button>";

    receiptContainer.innerHTML = receiptHTML;
}

function startNewOrder() {
    cart = [];
    updateCart();
    document.getElementById("receipt-container").innerHTML = "";
    document.forms["checkout-form"].reset();
}
