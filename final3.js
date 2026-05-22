const apiUrl = "https://fakestoreapi.com/products";
const productsDiv = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
let allProducts = [];
let cart = [];

async function fetchProducts() {
  productsDiv.innerHTML = "<p>Loading...</p>";
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    allProducts = data;
    displayProducts(allProducts);
  } catch (err) {
    productsDiv.innerHTML = "<p>Error Fetching Data</p>";
  }
}

function displayProducts(products) {
  productsDiv.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <h4>${p.title.slice(0,20)}...</h4>
      <p>${p.description.slice(0,50)}...</p>
      <p><b>$${p.price}</b></p>
      <button onclick="addToCart(${p.id})">Add To Cart</button>
      <button onclick="removeFromCart(${p.id})">Remove</button>
    `;
    productsDiv.appendChild(card);
  });
}


document.getElementById("searchbox").addEventListener("input", e => {
  const keyword = e.target.value.toLowerCase();
  const filtered = allProducts.filter(p => p.title.toLowerCase().includes(keyword));
  displayProducts(filtered);
});


function filterCategory(cat) {
  if (cat === "all") {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === cat);
    displayProducts(filtered);
  }
}


function addToCart(id) {
  const product = allProducts.find(p => p.id === id);
  if(product){
  cart.push(product);
  updateCart();
  console.log("Added:" , product.title);
  }else{
    console.log("products not found for id:" , id);
    
  }
  
}


function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  updateCart();
}


function updateCart() {
  cartitems.textContent = cart.length;
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  carttotal.textContent = total.toFixed(2);
}


fetchProducts();