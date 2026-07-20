// ================= products =================

var products = [
  {
    id: 1,
    name: "Espresso",
    price: 80,
    image: "image/espresso.jpg",
  },
  {
    id: 2,
    name: "Cappuccino",
    price: 95,
    image: "image/cappuccion.jpg",
  },
  {
    id: 3,
    name: "Latte",
    price: 90,
    image: "image/latte.jpg",
  },
  {
    id: 4,
    name: "Americano",
    price: 75,
    image: "image/americano.jpg",
  },
  {
    id: 5,
    name: "Mocha",
    price: 100,
    image: "image/mocha.jpg",
  },
  {
    id: 6,
    name: "Flat White",
    price: 95,
    image: "image/flat white.jpg",
  },
  {
    id: 7,
    name: "Macchiato",
    price: 85,
    image: "image/macchiato.jpg",
  },
  {
    id: 8,
    name: "Affogato",
    price: 110,
    image: "image/affogato.jpg",
  },
  {
    id: 9,
    name: "Iced Coffee",
    price: 70,
    image: "image/iced coffee.jpg",
  },
  {
    id: 10,
    name: "Cold Brew",
    price: 85,
    image: "image/cold brew.jpg",
  },
];

// ================= arrays =================

var cart = [];
var favorites = [];

// ================= varables =================

var cartContainer = document.getElementById("cartContainer");
var favoritesContainer = document.getElementById("favoritesContainer");
var productsSection = document.getElementById("productsSection");
var cartSection = document.getElementById("cartSection");
var favSection = document.getElementById("favSection");

// ================= sections =================

function showProducts() {
  productsSection.style.display = "block";
  cartSection.style.display = "none";
  favSection.style.display = "none";
}

function showCart() {
  productsSection.style.display = "none";
  cartSection.style.display = "block";
  favSection.style.display = "none";
}

function showFav() {
  productsSection.style.display = "none";
  cartSection.style.display = "none";
  favSection.style.display = "block";
}

// ================= add to cart =================

function addToCart(id) {
  var product = products.find(function (item) {
    return item.id == id;
  });

  cart.push(product);

  renderCart();
}
// ================= add to favorites =================

function addToFav(id) {
  var product = products.find(function (item) {
    return item.id == id;
  });

  favorites.push(product);

  renderFav();
}

// ================= cart =================

function renderCart() {
  if (cart.length == 0) {
    cartContainer.innerHTML = "<p>No items in cart.</p>";
    return;
  }

  cartContainer.innerHTML = "";

  for (var i = 0; i < cart.length; i++) {
    cartContainer.innerHTML +=
      "<div class='card'>" +
      "<img src='" +
      cart[i].image +
      "'>" +
      "<h3>" +
      cart[i].name +
      "</h3>" +
      "<p>" +
      cart[i].price +
      " EGP</p>" +
      "<div class='buttons'>" +
      "<button class='removeBtn' onclick='deleteFromCart(" +
      cart[i].id +
      ")'>Remove</button>" +
      "</div>" +
      "</div>";
  }
}

// =================  favorites =================

function renderFav() {
  if (favorites.length == 0) {
    favoritesContainer.innerHTML = "<p>No favorite items.</p>";
    return;
  }

  favoritesContainer.innerHTML = "";

  for (var i = 0; i < favorites.length; i++) {
    favoritesContainer.innerHTML +=
      "<div class='card'>" +
      "<img src='" +
      favorites[i].image +
      "'>" +
      "<h3>" +
      favorites[i].name +
      "</h3>" +
      "<p>" +
      favorites[i].price +
      " EGP</p>" +
      "<div class='buttons'>" +
      "<button class='removeBtn' onclick='deleteFromFav(" +
      favorites[i].id +
      ")'>" +
      "Remove" +
      "</button>" +
      "</div>" +
      "</div>";
  }
}

// ================= delete from cart =================

function deleteFromCart(id) {
  cart = cart.filter(function (item) {
    return item.id != id;
  });

  renderCart();
}

// ================= delete from favorites =================

function deleteFromFav(id) {
  favorites = favorites.filter(function (item) {
    return item.id != id;
  });

  renderFav();
}
