// registration
document.addEventListener("DOMContentLoaded", function() {
  let regForm = document.getElementById("registerForm");
  if (regForm) {
    regForm.addEventListener("submit", function(e) {
      e.preventDefault();
      localStorage.setItem("user", JSON.stringify({
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
      }));
      alert("Registration successful!");
      window.location.href = "login.html";
    });
  }
});

// login
document.addEventListener("DOMContentLoaded", function() {
  let loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      let email = document.getElementById("email").value;
      let password = document.getElementById("password").value;
      let user = JSON.parse(localStorage.getItem("user"));
      if (user && user.email === email && user.password === password) {
        alert("Login successful!");
        window.location.href = "index.html";
      } else {
        alert("Incorrect email and/or password");
      }
    });
  }
});

// add to cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name: name, price: price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Item added to cart!");
  displayCart(); // refresh dynamic cart
}

// remove single item
function removeItem(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// clear cart
function clearCart() {
  localStorage.removeItem("cart");
  displayCart();
}

// display cart with images
function displayCart() {
  let table = document.getElementById("cartTable");
  if (!table) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  table.innerHTML = `
    <tr>
      <th>Image</th>
      <th>Item</th>
      <th>Price</th>
      <th>Remove</th>
    </tr>
  `;

  cart.forEach((item, i) => {
    let imgSrc = "images/" + item.name.toLowerCase().replace(/\s+/g, "-") + ".jpg";
    table.innerHTML += `
      <tr>
        <td><img src="${imgSrc}" alt="${item.name}" width="80"></td>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td><button onclick="removeItem(${i})">X</button></td>
      </tr>
    `;
  });
}

// checkout
function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Grab customer info
    let nameInput = document.getElementById("fullName").value;
    let addressInput = document.getElementById("address").value;

    if (!nameInput || !addressInput) {
        alert("Please enter your full name and address!");
        return;
    }

    // Save cart and customer info to localStorage
    localStorage.setItem("invoice", JSON.stringify(cart));
    localStorage.setItem("customerInfo", JSON.stringify({
        name: nameInput,
        address: addressInput
    }));

    localStorage.removeItem("cart"); // Clear cart
    alert("Your order is confirmed!");
    window.location.href = "invoice.html"; // Redirect to invoice page
}

// display invoice
document.addEventListener("DOMContentLoaded", () => {
  let box = document.getElementById("invoiceList");
  if (!box) return;

  // NEW: display customer info
  let customer = JSON.parse(localStorage.getItem("customerInfo"));
  if (customer) {
      box.innerHTML = `<p><b>Name:</b> ${customer.name}</p>
                       <p><b>Address:</b> ${customer.address}</p>`;
  }

  let invoice = JSON.parse(localStorage.getItem("invoice")) || [];
  let orderDate = new Date();
  let dateEl = document.getElementById("orderDate");
  if (dateEl) dateEl.innerText = "Order Date: " + orderDate.toDateString();

  if (invoice.length === 0) {
    box.innerHTML += "<p>No invoice found.</p>";
    return;
  }

  let subtotal = 0;
  let html = "<table><tr><th>Product</th><th>Price</th></tr>";
  invoice.forEach(item => {
    html += `<tr><td>${item.name}</td><td>$${item.price}</td></tr>`;
    subtotal += item.price;
  });
  html += "</table>";

  let tax = subtotal * 0.15;
  let total = subtotal + tax;
  html += `<p>Subtotal: $${subtotal.toFixed(2)}</p>`;
  html += `<p>Tax (15%): $${tax.toFixed(2)}</p>`;
  html += `<p><b>Total: $${total.toFixed(2)}</b></p>`;

  box.innerHTML += html;
});

// load cart on page load
document.addEventListener("DOMContentLoaded", displayCart);
