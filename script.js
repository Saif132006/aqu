// Product list with images + ratings
const products = [
  // Aquariums
  { id: 1, name: "Nano Aquarium 20L", price: 60, category: "Aquarium", rating: 4, img: "https://images.unsplash.com/photo-1604399547375.jpg" },
  { id: 2, name: "Large Glass Aquarium 100L", price: 220, category: "Aquarium", rating: 5, img: "https://images.unsplash.com/photo-1583089726954.jpg" },
  { id: 3, name: "Goldfish Bowl 10L", price: 35, category: "Aquarium", rating: 3, img: "https://images.unsplash.com/photo-1574158622682-e40e69881006.jpg" },
  { id: 4, name: "Designer Aquarium Tank 60L", price: 150, category: "Aquarium", rating: 4, img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a.jpg" },

  // Accessories
  { id: 5, name: "Filter Pump 500", price: 120, category: "Accessories", rating: 5, img: "https://images.unsplash.com/photo-1599058917212.jpg" },
  { id: 6, name: "LED Light Combo", price: 85, category: "Accessories", rating: 4, img: "https://images.unsplash.com/photo-1582719478250.jpg" },
  { id: 7, name: "Aquarium Heater 50W", price: 45, category: "Accessories", rating: 3, img: "https://images.unsplash.com/photo-1616401785033.jpg" },
  { id: 8, name: "Cleaning Kit (Brush + Net)", price: 30, category: "Accessories", rating: 4, img: "https://images.unsplash.com/photo-1524492449090.jpg" },
  { id: 9, name: "Air Pump with Bubbles", price: 55, category: "Accessories", rating: 5, img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29.jpg" },

  // Plants & Decor
  { id: 10, name: "Aquarium Plants Set", price: 40, category: "Accessories", rating: 4, img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29.jpg" },
  { id: 11, name: "Artificial Coral Decor", price: 25, category: "Accessories", rating: 3, img: "https://images.unsplash.com/photo-1602562849931.jpg" },
  { id: 12, name: "Driftwood Decoration", price: 65, category: "Accessories", rating: 5, img: "https://images.unsplash.com/photo-1616401785033.jpg" },

  // Fish Food
  { id: 13, name: "Premium Fish Food 500g", price: 20, category: "Food", rating: 4, img: "https://images.unsplash.com/photo-1601924582971.jpg" },
  { id: 14, name: "Tropical Fish Food 1kg", price: 28, category: "Food", rating: 5, img: "https://images.unsplash.com/photo-1562813733-b31f71025d54.jpg" },
  { id: 15, name: "Goldfish Flakes 500g", price: 18, category: "Food", rating: 3, img: "https://images.unsplash.com/photo-1524592094714-cd63c0b76d09.jpg" }
];

// Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart + update count
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  document.querySelectorAll("#cart-count").forEach(span => {
    span.textContent = cart.length;
  });
}

// ⭐ Generate rating stars
function getStars(rating) {
  let stars = "";
  for (let i = 0; i < 5; i++) {
    stars += i < rating ? "⭐" : "☆";
  }
  return stars;
}

// Show all products
function showProducts() {
  const main = document.getElementById("main-content");
  main.innerHTML = "<div class='products'></div>";
  const container = main.querySelector(".products");

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${getStars(p.rating)}</p>
      <p><strong>$${p.price}</strong></p>
      <p>Category: ${p.category}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button onclick="buyNow(${p.id})" style="background:green;">Buy Now</button>
    `;
    container.appendChild(div);
  });

  saveCart();
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
  alert(${product.name} added to cart);
}

// Buy Now → go directly to checkout
function buyNow(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  saveCart();
  window.location.href = "checkout.html";
}

// Show cart
function showCart() {
  const main = document.getElementById("main-content");
  if (cart.length === 0) {
    main.innerHTML = "<h2>Your cart is empty 🛒</h2>";
    return;
  }

  let html = "<h2>Your Cart</h2>";
  let total = 0;
  cart.forEach((item, index) => {
    html += `
      <div style="margin:10px 0;">
        <img src="${item.img}" style="width:80px; vertical-align:middle; border-radius:6px;"> 
        ${item.name} - $${item.price} 
        <button onclick="removeFromCart(${index})">❌ Remove</button>
      </div>
    `;
    total += item.price;
  });
  html += <h3>Total: $${total}</h3>;
  html += <a href="checkout.html" class="btn">✅ Checkout</a>;
  main.innerHTML = html;

  saveCart();
}

// Remove item
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  showCart();
}

// Search products
function searchProducts() {
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderFilteredProducts(filtered);
}

// Filter by category
function filterByCategory() {
  const category = document.getElementById("category").value;
  const filtered = category === "all" ? products : products.filter(p => p.category === category);
  renderFilteredProducts(filtered);
}

// Render filtered products
function renderFilteredProducts(items) {
  const main = document.getElementById("main-content");
  main.innerHTML = "<div class='products'></div>";
  const container = main.querySelector(".products");

  if (items.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  items.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${getStars(p.rating)}</p>
      <p><strong>$${p.price}</strong></p>
      <p>Category: ${p.category}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button onclick="buyNow(${p.id})" style="background:green;">Buy Now</button>
    `;
    container.appendChild(div);
  });
}

// Update cart count everywhere
document.addEventListener("DOMContentLoaded", saveCart);