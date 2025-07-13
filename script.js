const products = [
    { id: 1, name: "T-Shirt", price: 399, image: "T-shirt.jpg" },
    { id: 2, name: "Running Shoes", price: 1299, image: "sports-shoe.jpg" },
    { id: 3, name: "Cap", price: 199, image: "cap.jpg" },
    { id: 4, name: "Jeans", price: 899, image: "jean.jpg" },
    { id: 5, name: "Wrist Watch", price: 1499, image: "wrist watch.jpg" },
    { id: 6, name: "Sunglasses", price: 699, image: "sun glass.jpg" },
    { id: 7, name: "Backpack", price: 999, image: "Back pack.jpg" },
    { id: 8, name: "Formal Shirt", price: 499, image: "formal shirt.jpg" },
    { id: 9, name: "Wallet", price: 299, image: "wallet.jpg" },
    { id: 10, name: "Headphones", price: 1099, image: "hearset.jpg" },
    { id: 11, name: "Sports Jacket", price: 1699, image: "jacket.jpg" },
    { id: 12, name: "Sneakers", price: 1199, image: "sneakers.jpg" },
    { id: 13, name: "Smart Watch", price: 799, image: "smart watch.jpg" },
    { id: 14, name: "Power Bank", price: 899, image: "power bank.jpg" },
    { id: 15, name: "Bluetooth Speaker", price: 1299, image: "bluetooth.jpg" },
];


function register() {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
    }


    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.some((user) => user.email === email);

    if (userExists) {
        alert("User with this email already exists.");
        return;
    }


    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");
    window.location.href = "login.html";
}


function login() {
    const name = document.getElementById("loginName").value.trim();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const matchedUser = users.find(
        (user) => user.name === name && user.password === password
    );

    if (matchedUser) {
        localStorage.setItem("currentUser", JSON.stringify(matchedUser));
        alert(` Welcome, ${matchedUser.name}!`);
        window.location.href = "home.html";
    } else {
        alert("❌ Invalid name or password.");
    }
}

// ------------------ Load Products ------------------
function loadProducts() {
    const container = document.getElementById("product-list");
    container.innerHTML = "";
    products.forEach((product) => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
        container.appendChild(card);
    });
}

// ------------------ Add to Cart ------------------
function addToCart(id) {
    const product = products.find((p) => p.id === id);
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart`);
}

// ------------------ Load Cart ------------------
function loadCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartContainer = document.getElementById("cart-items");
    const totalDisplay = document.getElementById("cart-total");

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        totalDisplay.textContent = "";
        return;
    }

    let total = 0;
    cartContainer.innerHTML = "";

    cart.forEach((item) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>Price: ₹${item.price}</p>
      <p>Qty: ${item.qty}</p>
      <p>Total: ₹${itemTotal}</p>
    `;
        cartContainer.appendChild(card);
    });

    totalDisplay.textContent = `Grand Total: ₹${total}`;
}

// ------------------ Place Order ------------------
function placeOrder() {
    const cart = localStorage.getItem("cart");
    if (cart) {
        localStorage.setItem("order", cart);
        localStorage.removeItem("cart");
        window.location.href = "order.html";
    } else {
        alert("Your cart is empty.");
    }
}

// ------------------ Load Order Summary ------------------
function loadOrderSummary() {
    const order = JSON.parse(localStorage.getItem("order")) || [];
    const summary = document.getElementById("order-summary");
    const totalDisplay = document.getElementById("order-total");

    if (order.length === 0) {
        summary.innerHTML = "<p>No order placed.</p>";
        totalDisplay.textContent = "";
        return;
    }

    let total = 0;
    summary.innerHTML = "";

    order.forEach((item) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>Price: ₹${item.price}</p>
      <p>Qty: ${item.qty}</p>
      <p>Total: ₹${itemTotal}</p>
    `;
        summary.appendChild(card);
    });

    totalDisplay.textContent = `Total Bill: ₹${total}`;
}