const products = [
    { id: 1, name: "T-Shirt", price: 399, image: "demo1.jpg" },
    { id: 2, name: "Running Shoes", price: 1299, image: "demo2.jpg" },
    { id: 3, name: "Cap", price: 199, image: "demo3.jpg" },
    { id: 4, name: "Jeans", price: 899, image: "demo4.jpg" },
    { id: 5, name: "Wrist Watch", price: 1499, image: "ww.jpg" },
    { id: 6, name: "Sunglasses", price: 699, image: "sun.jpg" },
    { id: 7, name: "Backpack", price: 999, image: "demo6.jpg" },
    { id: 8, name: "Formal Shirt", price: 499, image: "demo7.jpg" },
    { id: 9, name: "Wallet", price: 299, image: "demo8.jpg" },
    { id: 10, name: "Headphones", price: 1099, image: "demo9.jpg" },
    { id: 11, name: "Sports Jacket", price: 1699, image: "demo10.jpg" },
    { id: 12, name: "Sneakers", price: 1199, image: "demo11.jpg" },
    { id: 13, name: "Smart Band", price: 799, image: "demo12.jpg" },
    { id: 14, name: "Power Bank", price: 899, image: "demo13.jpg" },
    { id: 15, name: "Bluetooth Speaker", price: 1299, image: "bb.jpg" },
];

function register() {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        alert("❌ Please fill in all fields.");
        return;
    }

    fetch("http://localhost/new/backend/register.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        })
        .then((res) => {
            if (!res.ok) throw new Error("Network response was not ok");
            return res.json();
        })
        .then((data) => {
            console.log("Server response:", data); // ✅ View actual error from PHP
            alert(data.message);
            if (data.success) window.location.href = "login.html";
        })
        .catch((err) => {
            console.error("❌ Registration error:", err);
            alert("❌ Registration failed. See console.");
        });
}

function login() {
    const name = document.getElementById("loginName").value.trim();
    const password = document.getElementById("loginPassword").value;

    fetch("http://localhost/new/backend/login.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, password }),
        })
        .then((res) => res.json())
        .then((data) => {
            alert(data.message);
            if (data.success) {
                localStorage.setItem("currentUser", data.user);
                window.location.href = "home.html";
            }
        })
        .catch(() => alert("❌ Login failed."));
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
    alert($ { product.name }
        added to cart);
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

    totalDisplay.textContent = Grand Total: ₹$ { total };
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

    totalDisplay.textContent = Total Bill: ₹$ { total };
}