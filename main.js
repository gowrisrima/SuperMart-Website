//product js
// product js
const products = [
  {
    id: 1,
    name: "Apple",
    price: 100,
    category: "fruits",
    rating: 4,
    image: "images/apple.jpg",
    reviews: 32
  },
  {
    id: 2,
    name: "Banana",
    price: 50,
    category: "fruits",
    rating: 3,
    image: "images/banana.jpg",
    reviews: 24
  },
  {
    id: 3,
    name: "Orange",
    price: 80,
    category: "fruits",
    rating: 5,
    image: "images/orange.jpg",
    reviews: 40
  },
  {
    id: 4,
    name: "Grapes",
    price: 120,
    category: "fruits",
    rating: 4,
    image: "images/grapes.jpg",
    reviews: 28
  },

  {
    id: 5,
    name: "Milk",
    price: 70,
    category: "dairy",
    rating: 5,
    image: "images/milk.jpg",
    reviews: 18
  },
  {
    id: 6,
    name: "Curd",
    price: 60,
    category: "dairy",
    rating: 4,
    image: "images/curd.jpg",
    reviews: 22
  },
  {
    id: 7,
    name: "Butter",
    price: 150,
    category: "dairy",
    rating: 4,
    image: "images/butter.jpg",
    reviews: 15
  },
  {
    id: 8,
    name: "Cheese",
    price: 200,
    category: "dairy",
    rating: 5,
    image: "images/cheese.jpg",
    reviews: 30
  },

  {
    id: 9,
    name: "Carrot",
    price: 40,
    category: "vegetables",
    rating: 4,
    image: "images/carrot.jpg",
    reviews: 21
  },
  {
    id: 10,
    name: "Tomato",
    price: 30,
    category: "vegetables",
    rating: 3,
    image: "images/tomato.jpg",
    reviews: 19
  },
  {
    id: 11,
    name: "Potato",
    price: 25,
    category: "vegetables",
    rating: 4,
    image: "images/potato.jpg",
    reviews: 26
  },
  {
    id: 12,
    name: "Onion",
    price: 35,
    category: "vegetables",
    rating: 3,
    image: "images/onion.jpg",
    reviews: 23
  }
];

let selectedCategories = [];

function toggleCategory(button, category) {
  button.classList.toggle('active');

  if (selectedCategories.includes(category)) {
    selectedCategories = selectedCategories.filter(c => c !== category);
  } else {
    selectedCategories.push(category);
  }

  if (selectedCategories.length === 0) {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(p =>
      selectedCategories.includes(p.category)
    );
  }

  renderProducts(filteredProducts);
}

if (document.getElementById("productList")) {
  displayProducts(products);
}

function displayProducts(list) {
  const container = document.getElementById("productList");
  if (!container) return
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="product-card" onclick="openDetail(${p.id})">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>

        <div class="stars">
          ${"★".repeat(p.rating)}${"☆".repeat(5 - p.rating)}
        </div>

        <p class="price">₹${p.price}</p>
      </div>
    `;
  });
}

function filterByRating(value) {
  const filtered =
    value == 0 ? products : products.filter(p => p.rating >= value);
  displayProducts(filtered);
}


function filterByCategory(cat) {
  const filtered = cat === "all" ? products : products.filter(p => p.category === cat);
  displayProducts(filtered);
}

function sortByPrice(order) {
  let sorted = [...products];

  if (order === "low") sorted.sort((a,b) => a.price - b.price);
  if (order === "high") sorted.sort((a,b) => b.price - a.price);

  displayProducts(sorted);
}

function openDetail(id) {
  localStorage.setItem("pid", id);
  window.location.href = "product-detail.html";
}

function toggleMultiple(val) {
  displayProducts(val ? products.slice(0,5) : products);
}
// initialize product listing on load
displayProducts(products);

//product detail js
function loadProduct() {
  const id = localStorage.getItem("pid");
  const p = products.find(x => x.id == id);
  if (!p) return;

  document.getElementById("productRating").innerHTML =
  "★".repeat(p.rating) + "☆".repeat(5 - p.rating) +
  ` <span class="review-count">(${p.reviews} Reviews)</span>`;


  // Breadcrumb + title
  document.getElementById("productName").innerText = p.name;
  document.getElementById("productTitle").innerText = p.name;

  // Price
  document.getElementById("productPrice").innerText = "₹" + p.price;

  // ⭐ THIS LINE IS THE KEY ⭐
  document.getElementById("productImage").src = p.image;

  // Cart count
  const currentUser = localStorage.getItem("username");
  const cart = JSON.parse(localStorage.getItem(`${currentUser}_cart`)) || [];
  document.getElementById("cartCount").innerText = cart.length;

}

function addToCart() {
  const id = localStorage.getItem("pid");
  const product = products.find(x => x.id == id);
  if (!product) return;

  const currentUser = localStorage.getItem("username");
  if (!currentUser) {
    alert("Please login first!");
    return;
  }

  let cart = JSON.parse(localStorage.getItem(`${currentUser}_cart`)) || [];
  cart.push(product);
  localStorage.setItem(`${currentUser}_cart`, JSON.stringify(cart));

  document.getElementById("cartCount").innerText = cart.length;
}

function displayCartItems() {
  const dropdown = document.getElementById("cartDropdown");
  const currentUser = localStorage.getItem("username");
  let cart = JSON.parse(localStorage.getItem(`${currentUser}_cart`)) || [];

  if (cart.length === 0) {
    dropdown.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  dropdown.innerHTML = cart.map(item => `
    <div class="cart-item">
      ${item.name} - ₹${item.price}
    </div>
  `).join('');
}

function addToWishlist() {
  const currentUser = localStorage.getItem("username");
  if (!currentUser) {
    alert("Please login to add to wishlist");
    return;
  }

  const product = {
    id: document.getElementById("productTitle").dataset.id,
    name: document.getElementById("productTitle").textContent,
    price: document.getElementById("productPrice").textContent,
    image: document.getElementById("productImage").src
  };

  let wishlist = JSON.parse(localStorage.getItem(`${currentUser}_wishlist`)) || [];

  const exists = wishlist.find(p => p.id === product.id);
  if (exists) {
    alert("Product already in wishlist!");
    return;
  }

  wishlist.push(product);
  localStorage.setItem(`${currentUser}_wishlist`, JSON.stringify(wishlist));
  alert("Added to wishlist!");

  displayWishlistItems(); // update the dropdown immediately
}

function displayWishlistItems() {
  const dropdown = document.getElementById("wishlistDropdown");
  const currentUser = localStorage.getItem("username");
  let wishlist = JSON.parse(localStorage.getItem(`${currentUser}_wishlist`)) || [];

  if (wishlist.length === 0) {
    dropdown.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }

  dropdown.innerHTML = wishlist.map(item => `
    <div class="wishlist-item">
      ${item.name} - ₹${item.price}
    </div>
  `).join('');
}

function toggleWishlist() {
  const currentUser = localStorage.getItem("username");
  if (!currentUser) {
    alert("Please login to use wishlist");
    return;
  }

  const product = products.find(
    x => x.id == localStorage.getItem("pid")
  );
  if (!product) return;

  let wishlist = JSON.parse(localStorage.getItem(`${currentUser}_wishlist`)) || [];
  const wishlistBtn = document.getElementById("wishlistBtn");

  // Check if product already in wishlist
  const index = wishlist.findIndex(p => p.id == product.id);

  if (index > -1) {
    // Remove from wishlist
    wishlist.splice(index, 1);
    localStorage.setItem(`${currentUser}_wishlist`, JSON.stringify(wishlist));
    wishlistBtn.innerHTML = "♡ WISHLIST"; // white heart
    alert("Removed from wishlist");
  } else {
    // Add to wishlist
    wishlist.push(product);
    localStorage.setItem(`${currentUser}_wishlist`, JSON.stringify(wishlist));
    wishlistBtn.innerHTML = "💗 WISHLIST"; // pink heart
    alert("Added to wishlist");
  }

  displayWishlistItems(); // update dropdown
}

function toggleCart() {
  const currentUser = localStorage.getItem("username");
  if (!currentUser) {
    alert("Please login first!");
    return;
  }

  const productId = localStorage.getItem("pid");
  const product = products.find(p => p.id == productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem(`${currentUser}_cart`)) || [];
  const cartBtn = document.getElementById("cartBtn");

  // Check if product is already in cart
  const index = cart.findIndex(p => p.id == product.id);

  if (index > -1) {
    // Remove from cart
    cart.splice(index, 1);
    localStorage.setItem(`${currentUser}_cart`, JSON.stringify(cart));
    cartBtn.innerText = "ADD TO CART";
    alert("Removed from cart");
  } else {
    // Add to cart
    cart.push(product);
    localStorage.setItem(`${currentUser}_cart`, JSON.stringify(cart));
    cartBtn.innerText = "REMOVE FROM CART";
    alert("Added to cart");
  }

  updateCartAndWishlist(); // update cart count and dropdown
}

function updateCartAndWishlist() {
  const currentUser = localStorage.getItem("username");
  if (!currentUser) return;

  // Cart
  const cart = JSON.parse(localStorage.getItem(`${currentUser}_cart`)) || [];
  document.getElementById("cartCount").innerText = cart.length;
  const cartDropdown = document.getElementById("cartDropdown");
  cartDropdown.innerHTML = cart.length
    ? cart.map(item => `<div class="cart-item">${item.name} - ₹${item.price}</div>`).join("")
    : "<p>Cart is empty</p>";

  const wishlist = JSON.parse(localStorage.getItem(`${currentUser}_wishlist`)) || [];
  const productId = localStorage.getItem("pid");
  const wishlistBtn = document.getElementById("wishlistBtn");

  const exists = wishlist.find(p => p.id == productId);
  wishlistBtn.innerHTML = exists ? "💗 WISHLIST" : "♡ WISHLIST";
}

// call on page load and after adding to cart/wishlist
window.addEventListener("DOMContentLoaded", updateCartAndWishlist);


function buyNow() {
  window.location.href = "order.html";
}

function renderProducts(data) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  data.forEach(product => {
    productList.innerHTML += `
      <div class="product-card" onclick="openDetail(${product.id})">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        ${"★".repeat(product.rating)}${"☆".repeat(5 - product.rating)}
      </div>
    `;
  });
}




