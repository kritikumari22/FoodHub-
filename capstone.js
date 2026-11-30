
document.addEventListener("DOMContentLoaded", () => {

  // 1. Select all food cards
  const foodCards = document.querySelectorAll(".food-card");

  let cart = [];

  // 2. Create Cart Button
  const cartButton = document.createElement("button");
  cartButton.textContent = "🛒 Cart (0)";
  cartButton.id = "cart-button";

  cartButton.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: #E85D2A;
    color: white;
    padding: 13px 20px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    z-index: 1000;
    font-weight: bold;
  `;

  document.body.appendChild(cartButton);

  // 3. Create Cart Panel
  const cartPanel = document.createElement("div");
  cartPanel.id = "cart-panel";

  cartPanel.style.cssText = `
    display: none;
    position: fixed;
    top: 155px;
    right: 20px;
    width: 320px;
    max-height: 65vh;
    overflow-y: auto;
    background: white;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 20px #0003;
    z-index: 1001;
    color: #202020;
  `;

  document.body.appendChild(cartPanel);

  // 4. Add Food to Cart
  foodCards.forEach((card) => {

    const addButton = card.querySelector(".food-price a");

    if (!addButton) return;

    addButton.addEventListener("click", (event) => {
      event.preventDefault();

      const name = card.querySelector("h3, h2")?.textContent.trim()
        || "Food Item";

      const priceText = card.textContent.match(/₹\s*[\d,]+/);

      if (!priceText) {
        alert("Food price not found!");
        return;
      }

      const price = Number(priceText[0].replace(/[₹,\s]/g, ""));

      const existingItem = cart.find(item => item.name === name);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({
          name: name,
          price: price,
          quantity: 1
        });
      }

      updateCart();

      alert(name + " added to cart!");
    });
  });

  // 5. Update Cart
  function updateCart() {

    const totalItems = cart.reduce(
      (sum, item) => sum + item.quantity, 0
    );

    cartButton.textContent = `🛒 Cart (${totalItems})`;

    cartPanel.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Your Cart";
    cartPanel.appendChild(heading);

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "Your cart is empty.";
      cartPanel.appendChild(empty);
      return;
    }

    cart.forEach((item, index) => {

      const itemBox = document.createElement("div");
      itemBox.style.cssText =
        "border-bottom:1px solid #ddd;padding:12px 0;";

      const itemName = document.createElement("strong");
      itemName.textContent = item.name;

      const details = document.createElement("p");
      details.textContent =
        `₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}`;

      const decrease = document.createElement("button");
      decrease.textContent = "−";

      decrease.onclick = () => {
        item.quantity--;

        if (item.quantity === 0) {
          cart.splice(index, 1);
        }

        updateCart();
      };

      const increase = document.createElement("button");
      increase.textContent = "+";

      increase.onclick = () => {
        item.quantity++;
        updateCart();
      };

      const remove = document.createElement("button");
      remove.textContent = "Remove";

      remove.onclick = () => {
        cart.splice(index, 1);
        updateCart();
      };

      itemBox.append(
        itemName,
        details,
        decrease,
        " ",
        increase,
        " ",
        remove
      );

      cartPanel.appendChild(itemBox);
    });

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    const totalText = document.createElement("h3");
    totalText.textContent = `Total: ₹${total}`;

    cartPanel.appendChild(totalText);

    // 6. Place Order Button
    const orderButton = document.createElement("button");

    orderButton.textContent = "Place Order";

    orderButton.style.cssText = `
      background:#E85D2A;
      color:white;
      border:none;
      padding:12px 18px;
      border-radius:6px;
      cursor:pointer;
      width:100%;
      margin-top:10px;
    `;

    orderButton.onclick = () => {

      alert("Your order has been placed successfully!");

      cart = [];
      updateCart();

      cartPanel.style.display = "none";
    };

    cartPanel.appendChild(orderButton);
  }

  // 7. Open and Close Cart
  cartButton.addEventListener("click", () => {

    cartPanel.style.display =
      cartPanel.style.display === "none" ? "block" : "none";

  });

  // 8. Food Search
  const searchInput = document.querySelector(
    '.search-box input[type="text"], .search-box input:not([type])'
  );

  const searchForm = document.querySelector(".search-box");

  function searchFood() {

    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase().trim();

    foodCards.forEach(card => {

      const foodName = card.textContent.toLowerCase();

      card.style.display =
        foodName.includes(searchValue) ? "" : "none";

    });
  }

  if (searchInput) {

    searchInput.addEventListener("input", searchFood);

  }

  if (searchForm && searchForm.tagName === "FORM") {

    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      searchFood();
    });

  }

  // 9. Initial Cart Display
  updateCart();

  console.log("FoodHub JavaScript Loaded Successfully!");

});
