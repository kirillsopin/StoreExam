let cart = [];

const data = {
  winter: [
    {name:"Winter Jacket", price:120, img:"images/winter-jacket.jpg"},
    {name:"Thermo Hoodie", price:80, img:"images/thermo-hoodie.jpg"},
    {name:"Snow Pants", price:95, img:"images/snow-pants.jpg"}
  ],
  street: [
    {name:"Street Hoodie", price:70, img:"images/street-hoodie.jpg"},
    {name:"Oversize Tee", price:40, img:"images/oversize-tee.jpg"},
    {name:"Cargo Pants", price:85, img:"images/cargo-pants.jpg"}
  ],
  basic: [
    {name:"Basic Tee", price:25, img:"images/basic-tee.jpg"},
    {name:"Slim Hoodie", price:55, img:"images/slim-hoodie.jpg"},
    {name:"Minimal Pants", price:60, img:"images/minimal-pants.jpg"}
  ]
};

function showSection(id){
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function openCollection(type){
  showSection("shop");

  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  document.getElementById("shop-title").innerText =
    type.toUpperCase() + " COLLECTION";

  data[type].forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <div class="card-img">
        <img src="${item.img}" alt="${item.name}">
      </div>
      <h3>${item.name}</h3>
      <p>$${item.price}</p>
      <button class="buy" onclick="addToCart('${item.name}', ${item.price})">
        Додати в кошик
      </button>
    `;

    grid.appendChild(div);
  });
}

function addToCart(name, price){
  cart.push({name, price});
  updateCartCount();
  renderCart();
}

function updateCartCount(){
  document.getElementById("count").innerText = cart.length;
}

function openCart(){
  document.getElementById("cartModal").style.display = "flex";
  renderCart();
}

function closeCart(){
  document.getElementById("cartModal").style.display = "none";
}

function removeItem(index){
  cart.splice(index, 1);
  updateCartCount();
  renderCart();
}

function renderCart(){
  const box = document.getElementById("cartItems");
  const totalBox = document.getElementById("cartTotal");

  box.innerHTML = "";

  let total = 0;

  cart.forEach((item, i) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.name}</span>
      <div>
        $${item.price}
        <button onclick="removeItem(${i})">X</button>
      </div>
    `;

    box.appendChild(div);
  });

  totalBox.innerText = "Total: $" + total;
}