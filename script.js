
/*************** LOGIN FUNCTION ****************/
function login() {
  var username = document.getElementById("username")?.value;
  var password = document.getElementById("password")?.value;

  var savedU = localStorage.getItem("username");
  var savedP = localStorage.getItem("password");

  if (username === savedU && password === savedP) {
    localStorage.setItem("isLoggedIn", "true");
    alert("Login successful ✅");
    window.location.href = "index.html";
  } else {
    alert("Wrong username or password ❌");
  }
}

/*************** LOGOUT FUNCTION ****************/
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}

/*************** ADD TO CART ****************/
function addToCart(name, price, image, description, category, size, color, quantity, rating,total ) {
  alert(name + " added to cart 🛒");
}

/*************** NAVBAR HAMBURGER ****************/
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("open");
    });
  }

  /******** LOGIN / LOGOUT BUTTON AUTO CHANGE ********/
  const authBtn = document.getElementById("authBtn");
  if (authBtn) {
    if (localStorage.getItem("isLoggedIn") === "true") {
      authBtn.innerText = "Logout";
      authBtn.onclick = logout;
    } else {
      authBtn.innerText = "Login";
      authBtn.onclick = function () {
        window.location.href = "login.html";
      };
    }
  }

  /******** OWNER EMAIL (CONTACT PAGE) ********/
  const ownerEmail = "yourmail@gmail.com"; // 🔴 change this
  const emailLink = document.getElementById("owner-email");
  if (emailLink) {
    emailLink.href = "mailto:" + ownerEmail;
    emailLink.innerText = ownerEmail;
  }
});
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: name, price: price});
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "cart.html";

  // 🔴 CART PAGE KI REDIRECT
  window.location.href = "cart.html";
}
function searchProduct() {
  let query = document.getElementById("searchInput").value.toLowerCase();

  if (query.includes("dress") || query.includes("women")) {
    window.location.href = "women.html";
  } 
  else if (query.includes("shirt") || query.includes("men")) {
    window.location.href = "men.html";
  } 
  else if (query.includes("bag") || query.includes("watch") || query.includes("accessory")) {
    window.location.href = "accessories.html";
  } 
  else {
    alert("Product not found 😕");
  }
}
function toggleSearch() {
  const searchBox = document.querySelector(".search-container");

  if (searchBox.style.display === "flex") {
    searchBox.style.display = "none";
  } else {
    searchBox.style.display = "flex";
  }
}
document.getElementById("searchInput")?.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    searchProduct();
  }
});
function addToWishlist(name, price) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  // Already unda check
  let exists = wishlist.find(item => item.name === name);
  if (exists) {
    alert("Already in wishlist ❤️");
    return;
  }

  wishlist.push({ name: name, price: price });
  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  alert("Added to wishlist ❤️");
}
function openWishlist() {
  window.location.href = "wishlist.html";
}
function updateWishlistCount() {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let badge = document.getElementById("wishCount");
  if (badge) {
    badge.innerText = wishlist.length;
  }
}

// page load ayinappudu count update
document.addEventListener("DOMContentLoaded", updateWishlistCount);
updateWishlistCount();
function addToWishlist(name, price) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  let exists = wishlist.find(item => item.name === name);
  if (exists) {
    alert("Already in wishlist ❤️");
    return;
  }

  wishlist.push({ name, price });
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistCount();

  alert("Added to wishlist ❤️");
}


