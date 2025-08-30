// Product Data with Local Images
const products = [
  { id: 1, name: "Laptop", price: 800, image: "images/laptop.jpg" },
  { id: 2, name: "Headphone", price: 120, image: "images/headphone.jpg" },
  { id: 3, name: "Sneakers", price: 60, image: "images/sneakers.jpg" },
  { id: 4, name: "Smartphone", price: 500, image: "images/smartphone.jpg" }
];

const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Products
function displayProducts() {
  productList.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const cartItem = cart.find(item => item.id === id);
  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  displayCart();
}

// Update cart count
function updateCartCount() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Display cart
function displayCart() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty</p>";
    cartTotal.textContent = "0";
    return;
  }
  cartItemsContainer.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>$${item.price} × ${item.quantity} = $${(item.price*item.quantity).toFixed(2)}</p>
        <button class="btn" onclick="removeFromCart(${idx})">Remove</button>
      </div>
    </div>
  `).join("");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = total.toFixed(2);
}

// Remove from cart
function removeFromCart(idx) {
  cart.splice(idx, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

// Checkout
document.getElementById("checkout-btn").addEventListener("click", () => {
  alert("Checkout feature coming soon!");
});

// Init
displayProducts();
updateCartCount();
displayCart();
