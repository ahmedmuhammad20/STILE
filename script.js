const STORAGE_KEYS = {
  products: "stile_products",
  services: "stile_services",
  orders: "stile_orders",
  settings: "stile_settings",
  cart: "stile_accessories_cart",
};

const defaultProducts = [
  { name: "Gas Stove", price: 18000, image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=900&q=80" },
  { name: "Iron Grill", price: 6500, image: "https://images.unsplash.com/photo-1621847468516-1f66f1bc2d98?auto=format&fit=crop&w=900&q=80" },
  { name: "Burner", price: 7500, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80" },
  { name: "Burner & Valve", price: 9500, image: "https://images.unsplash.com/photo-1581091215367-59ab6dcef8a6?auto=format&fit=crop&w=900&q=80" },
  { name: "Valves", price: 5000, image: "https://images.unsplash.com/photo-1601302918337-264f1f5c67a6?auto=format&fit=crop&w=900&q=80" },
  { name: "Cast Iron Burner", price: 12500, image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80" },
  { name: "Gas Cylinder", price: 42000, image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=900&q=80" },
  { name: "Coffee Stove", price: 11000, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80" },
  { name: "Gas Hose", price: 4500, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80" },
  { name: "Nut & Joint", price: 3500, image: "https://images.unsplash.com/photo-1581147036324-c1c3f7f67f5b?auto=format&fit=crop&w=900&q=80" },
];

const defaultServices = [
  "LPG Home Delivery",
  "Estate Domestic Gas Piping",
  "Gas Skid Construction",
  "Storage Tank Installation",
  "Lubricants Distribution",
];

const dummyOrders = [
  {
    id: "ORD-DEMO-001",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    status: "Completed",
    source: "Accessories Page",
    customerName: "Aisha Bello",
    phone: "+234 803 111 2244",
    email: "aisha.bello@example.com",
    orderType: "Home Delivery",
    paymentMethod: "Card",
    category: "Accessories",
    quantity: 3,
    items: ["Gas Hose x1", "Burner x2"],
    totalAmount: 19500,
    address: "Lekki Phase 1, Lagos",
  },
  {
    id: "ORD-DEMO-002",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    status: "Pending",
    source: "Services Page",
    customerName: "Chinedu Okafor",
    phone: "+234 805 222 1199",
    email: "",
    orderType: "Delivery",
    paymentMethod: "Cash on Delivery",
    category: "LPG Refill",
    quantity: 2,
    items: ["12.5kg Cylinder Refill"],
    totalAmount: 0,
    address: "Gwarinpa, Abuja",
  },
  {
    id: "ORD-DEMO-003",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 15).toISOString(),
    status: "Processing",
    source: "Accessories Page",
    customerName: "Tolu Adeyemi",
    phone: "+234 807 333 4400",
    email: "tolu.adeyemi@example.com",
    orderType: "Pickup",
    paymentMethod: "Card",
    category: "Accessories",
    quantity: 2,
    items: ["Gas Stove x1", "Iron Grill x1"],
    totalAmount: 24500,
    address: "",
  },
  {
    id: "ORD-DEMO-004",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),
    status: "Pending",
    source: "Services Page",
    customerName: "Maryam Yusuf",
    phone: "+234 809 444 7788",
    email: "maryam.yusuf@example.com",
    orderType: "Delivery",
    paymentMethod: "Cash on Delivery",
    category: "Accessories Order",
    quantity: 4,
    items: ["Valves", "Burner & Valve", "Gas Hose"],
    totalAmount: 0,
    address: "Kano Municipal, Kano",
  },
  {
    id: "ORD-DEMO-005",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: "Completed",
    source: "Accessories Page",
    customerName: "Emeka Nwosu",
    phone: "+234 812 555 6677",
    email: "",
    orderType: "Home Delivery",
    paymentMethod: "Card",
    category: "Accessories",
    quantity: 1,
    items: ["Gas Cylinder x1"],
    totalAmount: 42000,
    address: "Trans-Ekulu, Enugu",
  },
];

const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const bootstrapData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.products)) {
    writeStorage(STORAGE_KEYS.products, defaultProducts);
  }
  if (!localStorage.getItem(STORAGE_KEYS.services)) {
    writeStorage(STORAGE_KEYS.services, defaultServices);
  }
  if (!localStorage.getItem(STORAGE_KEYS.orders)) {
    writeStorage(STORAGE_KEYS.orders, []);
  }
  if (!localStorage.getItem(STORAGE_KEYS.settings)) {
    writeStorage(STORAGE_KEYS.settings, {
      phone: "+234 800 000 0000",
      email: "info@stileenergylpg.com",
      address: "Lagos, Nigeria",
    });
  }

  const existingOrders = readStorage(STORAGE_KEYS.orders, []);
  if (Array.isArray(existingOrders) && existingOrders.length === 0) {
    writeStorage(STORAGE_KEYS.orders, dummyOrders);
  }
};

bootstrapData();

const formatNaira = (amount) => `₦${Number(amount || 0).toLocaleString("en-NG")}`;

const setRequiredInGroup = (groupElement, isRequired) => {
  if (!groupElement) return;
  const fields = groupElement.querySelectorAll("input, textarea, select");
  fields.forEach((field) => {
    if (isRequired) {
      field.setAttribute("required", "required");
    } else {
      field.removeAttribute("required");
    }
  });
};

const saveOrder = (order) => {
  const orders = readStorage(STORAGE_KEYS.orders, []);
  const payload = {
    id: `ORD-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "Pending",
    ...order,
  };
  orders.unshift(payload);
  writeStorage(STORAGE_KEYS.orders, orders);
};

const populateManagedServiceOptions = () => {
  const serviceSelect = document.getElementById("service");
  if (!(serviceSelect instanceof HTMLSelectElement)) return;

  const services = readStorage(STORAGE_KEYS.services, defaultServices);
  serviceSelect.innerHTML = '<option value="">Select a service</option>';
  services.forEach((serviceName) => {
    const option = document.createElement("option");
    option.value = serviceName;
    option.textContent = serviceName;
    serviceSelect.appendChild(option);
  });
  const otherOption = document.createElement("option");
  otherOption.value = "Other";
  otherOption.textContent = "Other";
  serviceSelect.appendChild(otherOption);
};

populateManagedServiceOptions();

const mediaUpload = document.getElementById("mediaUpload");
const previewGrid = document.getElementById("previewGrid");

if (mediaUpload && previewGrid) {
  mediaUpload.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.files) return;

    previewGrid.innerHTML = "";

    Array.from(target.files).forEach((file) => {
      const wrapper = document.createElement("article");
      wrapper.className = "preview-item";

      const mediaUrl = URL.createObjectURL(file);

      if (file.type.startsWith("video/")) {
        const video = document.createElement("video");
        video.src = mediaUrl;
        video.controls = true;
        wrapper.appendChild(video);
      } else if (file.type.startsWith("image/")) {
        const image = document.createElement("img");
        image.src = mediaUrl;
        image.alt = file.name;
        wrapper.appendChild(image);
      }

      previewGrid.appendChild(wrapper);
    });
  });
}

const orderForm = document.getElementById("orderForm");
const deliveryFields = document.getElementById("deliveryFields");
const cardFields = document.getElementById("cardFields");
const orderMessage = document.getElementById("orderMessage");
const productCategory = document.getElementById("productCategory");
const accessoriesFields = document.getElementById("accessoriesFields");
const cylinderFields = document.getElementById("cylinderFields");
const cylinderSize = document.getElementById("cylinderSize");

const updateOrderFields = () => {
  if (!orderForm) return;

  const orderTypeInput = orderForm.querySelector("input[name='orderType']:checked");
  const paymentInput = orderForm.querySelector("input[name='paymentMethod']:checked");
  const selectedCategory = productCategory instanceof HTMLSelectElement ? productCategory.value : "LPG Refill";

  const isDelivery = orderTypeInput && orderTypeInput.value === "Delivery";
  const isCard = paymentInput && paymentInput.value === "Card";
  const isAccessoriesOrder = selectedCategory === "Accessories Order";
  const requiresCylinder = selectedCategory === "LPG Refill" || selectedCategory === "LPG Cylinder Purchase";

  if (deliveryFields) {
    deliveryFields.classList.toggle("hidden", !isDelivery);
    setRequiredInGroup(deliveryFields, Boolean(isDelivery));
  }

  if (cardFields) {
    cardFields.classList.toggle("hidden", !isCard);
    setRequiredInGroup(cardFields, Boolean(isCard));
  }

  if (accessoriesFields) {
    accessoriesFields.classList.toggle("hidden", !isAccessoriesOrder);
    if (!isAccessoriesOrder) {
      const checks = accessoriesFields.querySelectorAll("input[type='checkbox']");
      checks.forEach((check) => {
        check.checked = false;
      });
    }
  }

  if (cylinderFields) {
    cylinderFields.classList.toggle("hidden", !requiresCylinder);
  }

  if (cylinderSize instanceof HTMLSelectElement) {
    if (requiresCylinder) {
      cylinderSize.setAttribute("required", "required");
    } else {
      cylinderSize.removeAttribute("required");
      cylinderSize.value = "";
    }
  }
};

if (orderForm) {
  orderForm.addEventListener("change", updateOrderFields);

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!orderForm.checkValidity()) {
      orderForm.reportValidity();
      return;
    }

    const selectedCategory = productCategory instanceof HTMLSelectElement ? productCategory.value : "LPG Refill";
    const selectedAccessories = orderForm.querySelectorAll("input[name='accessoryItems']:checked");

    if (selectedCategory === "Accessories Order" && selectedAccessories.length === 0) {
      if (orderMessage) {
        orderMessage.classList.remove("hidden");
        orderMessage.textContent = "Please select at least one accessory item to complete your order.";
      }
      return;
    }

    const orderType = orderForm.querySelector("input[name='orderType']:checked")?.value || "Pickup";
    const paymentMethod = orderForm.querySelector("input[name='paymentMethod']:checked")?.value || "Card";
    const selectedItems = Array.from(selectedAccessories).map((item) => item.value);

    saveOrder({
      source: "Services Page",
      customerName: String(orderForm.querySelector("#orderName")?.value || "").trim(),
      phone: String(orderForm.querySelector("#orderPhone")?.value || "").trim(),
      email: String(orderForm.querySelector("#orderEmail")?.value || "").trim(),
      orderType,
      paymentMethod,
      category: selectedCategory,
      quantity: Number(orderForm.querySelector("#quantity")?.value || 1),
      items: selectedItems.length > 0 ? selectedItems : [selectedCategory],
      totalAmount: 0,
      address: String(orderForm.querySelector("#deliveryAddress")?.value || "").trim(),
    });

    if (orderMessage) {
      orderMessage.classList.remove("hidden");
      orderMessage.textContent = `Order received for ${selectedCategory} (${orderType}). Payment method selected: ${paymentMethod}. Our team will call you shortly to confirm your request.`;
    }

    orderForm.reset();
    updateOrderFields();
  });

  updateOrderFields();
}

const accessoriesGrid = document.getElementById("accessoriesGrid");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCart");
const checkoutCartBtn = document.getElementById("checkoutCart");
const cartMessageEl = document.getElementById("cartMessage");
const accessoryCheckoutForm = document.getElementById("accessoryCheckoutForm");
const checkoutItemCountEl = document.getElementById("checkoutItemCount");
const checkoutTotalEl = document.getElementById("checkoutTotal");
const checkoutDeliveryFields = document.getElementById("checkoutDeliveryFields");
const checkoutCardFields = document.getElementById("checkoutCardFields");

const getCart = () => readStorage(STORAGE_KEYS.cart, []);
const saveCart = (cart) => writeStorage(STORAGE_KEYS.cart, cart);

const getCartTotals = (cart) => {
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return { totalQty, totalAmount };
};

const renderAccessoriesProducts = () => {
  if (!accessoriesGrid) return;
  const products = readStorage(STORAGE_KEYS.products, defaultProducts);

  accessoriesGrid.innerHTML = "";
  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <img class="product-image" src="${product.image || "https://images.unsplash.com/photo-1621847468516-1f66f1bc2d98?auto=format&fit=crop&w=900&q=80"}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="product-price">${formatNaira(product.price)}</p>
      <button class="btn btn-primary add-to-cart" data-name="${product.name}" data-price="${product.price}" type="button">Add to Cart</button>
    `;

    accessoriesGrid.appendChild(card);
  });
};

const renderCart = () => {
  if (!cartItemsEl || !cartTotalEl || !cartCountEl) return;

  const cart = getCart();
  const { totalQty, totalAmount } = getCartTotals(cart);

  cartCountEl.textContent = String(totalQty);
  cartTotalEl.textContent = formatNaira(totalAmount);

  if (checkoutItemCountEl) checkoutItemCountEl.textContent = String(totalQty);
  if (checkoutTotalEl) checkoutTotalEl.textContent = formatNaira(totalAmount);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="muted-text">Your cart is empty.</p>';
    return;
  }

  cartItemsEl.innerHTML = "";
  cart.forEach((item) => {
    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-top">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">${formatNaira(item.price * item.quantity)}</p>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" data-action="decrease" data-name="${item.name}" type="button">-</button>
        <span class="qty-label">Qty: ${item.quantity}</span>
        <button class="qty-btn" data-action="increase" data-name="${item.name}" type="button">+</button>
        <button class="remove-btn" data-action="remove" data-name="${item.name}" type="button">Remove</button>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });
};

const addToCart = (name, price) => {
  const cart = getCart();
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  saveCart(cart);
  renderCart();
};

const updateCartItem = (name, action) => {
  const cart = getCart();
  const index = cart.findIndex((item) => item.name === name);
  if (index === -1) return;

  if (action === "increase") cart[index].quantity += 1;
  if (action === "decrease") {
    cart[index].quantity -= 1;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
  }
  if (action === "remove") cart.splice(index, 1);

  saveCart(cart);
  renderCart();
};

const updateAccessoryCheckoutFields = () => {
  if (!accessoryCheckoutForm) return;

  const orderType = accessoryCheckoutForm.querySelector("input[name='checkoutOrderType']:checked")?.value;
  const paymentMethod = accessoryCheckoutForm.querySelector("input[name='checkoutPayment']:checked")?.value;

  const isHomeDelivery = orderType === "Home Delivery";
  const isCard = paymentMethod === "Card";

  if (checkoutDeliveryFields) {
    checkoutDeliveryFields.classList.toggle("hidden", !isHomeDelivery);
    setRequiredInGroup(checkoutDeliveryFields, Boolean(isHomeDelivery));
  }
  if (checkoutCardFields) {
    checkoutCardFields.classList.toggle("hidden", !isCard);
    setRequiredInGroup(checkoutCardFields, Boolean(isCard));
  }
};

if (accessoriesGrid && cartItemsEl) {
  renderAccessoriesProducts();

  accessoriesGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest(".add-to-cart");
    if (!(button instanceof HTMLButtonElement)) return;

    const name = button.dataset.name;
    const price = Number(button.dataset.price || 0);
    if (!name || !price) return;

    addToCart(name, price);
    if (cartMessageEl) {
      cartMessageEl.classList.remove("hidden");
      cartMessageEl.textContent = `${name} added to cart.`;
    }
  });

  cartItemsEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest("button[data-action]");
    if (!(button instanceof HTMLButtonElement)) return;

    const action = button.dataset.action;
    const name = button.dataset.name;
    if (!action || !name) return;
    updateCartItem(name, action);
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      saveCart([]);
      renderCart();
      if (accessoryCheckoutForm) accessoryCheckoutForm.classList.add("hidden");
      if (cartMessageEl) {
        cartMessageEl.classList.remove("hidden");
        cartMessageEl.textContent = "Cart cleared.";
      }
    });
  }

  if (checkoutCartBtn) {
    checkoutCartBtn.addEventListener("click", () => {
      const cart = getCart();
      if (cart.length === 0) {
        if (cartMessageEl) {
          cartMessageEl.classList.remove("hidden");
          cartMessageEl.textContent = "Your cart is empty. Add accessories to continue.";
        }
        return;
      }

      if (accessoryCheckoutForm) accessoryCheckoutForm.classList.remove("hidden");
      updateAccessoryCheckoutFields();

      if (cartMessageEl) {
        cartMessageEl.classList.remove("hidden");
        cartMessageEl.textContent = "Complete your checkout details below to submit your order.";
      }
    });
  }

  if (accessoryCheckoutForm) {
    accessoryCheckoutForm.addEventListener("change", updateAccessoryCheckoutFields);

    accessoryCheckoutForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const cart = getCart();
      if (cart.length === 0) {
        if (cartMessageEl) {
          cartMessageEl.classList.remove("hidden");
          cartMessageEl.textContent = "Your cart is empty. Add accessories before checkout.";
        }
        return;
      }

      if (!accessoryCheckoutForm.checkValidity()) {
        accessoryCheckoutForm.reportValidity();
        return;
      }

      const orderType = accessoryCheckoutForm.querySelector("input[name='checkoutOrderType']:checked")?.value || "Pickup";
      const paymentMethod = accessoryCheckoutForm.querySelector("input[name='checkoutPayment']:checked")?.value || "Card";
      const { totalAmount, totalQty } = getCartTotals(cart);

      saveOrder({
        source: "Accessories Page",
        customerName: String(accessoryCheckoutForm.querySelector("#checkoutName")?.value || "").trim(),
        phone: String(accessoryCheckoutForm.querySelector("#checkoutPhone")?.value || "").trim(),
        email: String(accessoryCheckoutForm.querySelector("#checkoutEmail")?.value || "").trim(),
        orderType,
        paymentMethod,
        category: "Accessories",
        quantity: totalQty,
        items: cart.map((item) => `${item.name} x${item.quantity}`),
        totalAmount,
        address: String(accessoryCheckoutForm.querySelector("#checkoutAddress")?.value || "").trim(),
      });

      if (cartMessageEl) {
        cartMessageEl.classList.remove("hidden");
        cartMessageEl.textContent = `Accessories checkout submitted for ${orderType}. Payment method: ${paymentMethod}. Total: ${formatNaira(totalAmount)}.`;
      }

      accessoryCheckoutForm.reset();
      accessoryCheckoutForm.classList.add("hidden");
      saveCart([]);
      renderCart();
      updateAccessoryCheckoutFields();
    });

    updateAccessoryCheckoutFields();
  }

  renderCart();
}

const adminStats = {
  orders: document.getElementById("statOrders"),
  customers: document.getElementById("statCustomers"),
  products: document.getElementById("statProducts"),
  services: document.getElementById("statServices"),
  revenue: document.getElementById("statRevenue"),
  pending: document.getElementById("statPending"),
};

const ordersTableBody = document.getElementById("ordersTableBody");
const productForm = document.getElementById("productForm");
const productsList = document.getElementById("productsList");
const serviceForm = document.getElementById("serviceForm");
const servicesList = document.getElementById("servicesList");
const customersList = document.getElementById("customersList");
const settingsForm = document.getElementById("settingsForm");
const settingsMessage = document.getElementById("settingsMessage");

const renderAdminStats = () => {
  if (!adminStats.orders) return;

  const orders = readStorage(STORAGE_KEYS.orders, []);
  const products = readStorage(STORAGE_KEYS.products, defaultProducts);
  const services = readStorage(STORAGE_KEYS.services, defaultServices);

  const revenue = orders.reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);
  const pending = orders.filter((order) => order.status === "Pending").length;

  const customerKeys = new Set(
    orders
      .map((order) => `${order.customerName || ""}__${order.phone || ""}`)
      .filter((key) => key !== "__")
  );

  adminStats.orders.textContent = String(orders.length);
  adminStats.customers.textContent = String(customerKeys.size);
  adminStats.products.textContent = String(products.length);
  adminStats.services.textContent = String(services.length);
  adminStats.revenue.textContent = formatNaira(revenue);
  adminStats.pending.textContent = String(pending);
};

const renderOrdersTable = () => {
  if (!ordersTableBody) return;
  const orders = readStorage(STORAGE_KEYS.orders, []);

  if (orders.length === 0) {
    ordersTableBody.innerHTML = '<tr><td colspan="7">No orders yet.</td></tr>';
    return;
  }

  ordersTableBody.innerHTML = "";
  orders.forEach((order) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${new Date(order.createdAt).toLocaleString()}</td>
      <td>${order.customerName || "-"}<br/><small>${order.phone || ""}</small></td>
      <td>${order.category || "-"}<br/><small>${order.orderType || ""}</small></td>
      <td>${Array.isArray(order.items) ? order.items.join(", ") : "-"}</td>
      <td>${formatNaira(order.totalAmount || 0)}</td>
      <td>
        <select class="order-status" data-id="${order.id}">
          <option value="Pending" ${order.status === "Pending" ? "selected" : ""}>Pending</option>
          <option value="Processing" ${order.status === "Processing" ? "selected" : ""}>Processing</option>
          <option value="Completed" ${order.status === "Completed" ? "selected" : ""}>Completed</option>
          <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>
      <td><button class="remove-btn admin-remove-order" type="button" data-id="${order.id}">Delete</button></td>
    `;
    ordersTableBody.appendChild(row);
  });
};

const renderProductsList = () => {
  if (!productsList) return;
  const products = readStorage(STORAGE_KEYS.products, defaultProducts);

  productsList.innerHTML = "";
  products.forEach((product, index) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.innerHTML = `
      <div>
        <strong>${product.name}</strong><br/>
        <small>${formatNaira(product.price)}</small>
      </div>
      <button class="remove-btn admin-remove-product" type="button" data-index="${index}">Remove</button>
    `;
    productsList.appendChild(row);
  });
};

const renderServicesList = () => {
  if (!servicesList) return;
  const services = readStorage(STORAGE_KEYS.services, defaultServices);
  servicesList.innerHTML = "";

  services.forEach((service, index) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.innerHTML = `
      <div><strong>${service}</strong></div>
      <button class="remove-btn admin-remove-service" type="button" data-index="${index}">Remove</button>
    `;
    servicesList.appendChild(row);
  });
};

const renderCustomers = () => {
  if (!customersList) return;
  const orders = readStorage(STORAGE_KEYS.orders, []);
  const map = new Map();

  orders.forEach((order) => {
    const key = `${order.customerName || "Unknown"}__${order.phone || ""}`;
    const entry = map.get(key) || {
      name: order.customerName || "Unknown",
      phone: order.phone || "-",
      email: order.email || "-",
      count: 0,
    };
    entry.count += 1;
    if (entry.email === "-" && order.email) entry.email = order.email;
    map.set(key, entry);
  });

  customersList.innerHTML = "";
  if (map.size === 0) {
    customersList.innerHTML = '<p class="muted-text">No customers yet.</p>';
    return;
  }

  Array.from(map.values()).forEach((customer) => {
    const row = document.createElement("div");
    row.className = "admin-list-item";
    row.innerHTML = `
      <div>
        <strong>${customer.name}</strong><br/>
        <small>${customer.phone} | ${customer.email}</small>
      </div>
      <span class="qty-label">${customer.count} order(s)</span>
    `;
    customersList.appendChild(row);
  });
};

const loadSettings = () => {
  if (!settingsForm) return;
  const settings = readStorage(STORAGE_KEYS.settings, {});
  const phone = settingsForm.querySelector("#businessPhone");
  const email = settingsForm.querySelector("#businessEmail");
  const address = settingsForm.querySelector("#businessAddress");

  if (phone) phone.value = settings.phone || "";
  if (email) email.value = settings.email || "";
  if (address) address.value = settings.address || "";
};

const refreshAdmin = () => {
  renderAdminStats();
  renderOrdersTable();
  renderProductsList();
  renderServicesList();
  renderCustomers();
  loadSettings();
};

if (ordersTableBody) {
  ordersTableBody.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement) || !target.classList.contains("order-status")) return;

    const orderId = target.dataset.id;
    const orders = readStorage(STORAGE_KEYS.orders, []);
    const row = orders.find((order) => order.id === orderId);
    if (!row) return;

    row.status = target.value;
    writeStorage(STORAGE_KEYS.orders, orders);
    refreshAdmin();
  });

  ordersTableBody.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest(".admin-remove-order");
    if (!(button instanceof HTMLButtonElement)) return;

    const orderId = button.dataset.id;
    const orders = readStorage(STORAGE_KEYS.orders, []).filter((order) => order.id !== orderId);
    writeStorage(STORAGE_KEYS.orders, orders);
    refreshAdmin();
  });
}

if (productForm && productsList) {
  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!productForm.checkValidity()) {
      productForm.reportValidity();
      return;
    }

    const name = String(productForm.querySelector("#productName")?.value || "").trim();
    const price = Number(productForm.querySelector("#productPrice")?.value || 0);
    if (!name || !price) return;

    const products = readStorage(STORAGE_KEYS.products, defaultProducts);
    products.push({
      name,
      price,
      image: "https://images.unsplash.com/photo-1601302918337-264f1f5c67a6?auto=format&fit=crop&w=900&q=80",
    });
    writeStorage(STORAGE_KEYS.products, products);

    productForm.reset();
    refreshAdmin();
    renderAccessoriesProducts();
  });

  productsList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest(".admin-remove-product");
    if (!(button instanceof HTMLButtonElement)) return;

    const index = Number(button.dataset.index);
    const products = readStorage(STORAGE_KEYS.products, defaultProducts);
    products.splice(index, 1);
    writeStorage(STORAGE_KEYS.products, products);
    refreshAdmin();
    renderAccessoriesProducts();
  });
}

if (serviceForm && servicesList) {
  serviceForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!serviceForm.checkValidity()) {
      serviceForm.reportValidity();
      return;
    }

    const name = String(serviceForm.querySelector("#serviceName")?.value || "").trim();
    if (!name) return;

    const services = readStorage(STORAGE_KEYS.services, defaultServices);
    services.push(name);
    writeStorage(STORAGE_KEYS.services, services);

    serviceForm.reset();
    refreshAdmin();
    populateManagedServiceOptions();
  });

  servicesList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest(".admin-remove-service");
    if (!(button instanceof HTMLButtonElement)) return;

    const index = Number(button.dataset.index);
    const services = readStorage(STORAGE_KEYS.services, defaultServices);
    services.splice(index, 1);
    writeStorage(STORAGE_KEYS.services, services);
    refreshAdmin();
    populateManagedServiceOptions();
  });
}

if (settingsForm) {
  settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const payload = {
      phone: String(settingsForm.querySelector("#businessPhone")?.value || "").trim(),
      email: String(settingsForm.querySelector("#businessEmail")?.value || "").trim(),
      address: String(settingsForm.querySelector("#businessAddress")?.value || "").trim(),
    };
    writeStorage(STORAGE_KEYS.settings, payload);

    if (settingsMessage) {
      settingsMessage.classList.remove("hidden");
      settingsMessage.textContent = "Business settings saved successfully.";
    }
  });
}

if (document.getElementById("adminStats")) {
  refreshAdmin();
}

const adminSideNav = document.getElementById("adminSideNav");
const adminViews = document.querySelectorAll(".admin-view");

const activateAdminView = (viewId) => {
  if (!adminViews.length) return;

  adminViews.forEach((view) => {
    view.classList.toggle("is-active", view.id === viewId);
  });

  if (!adminSideNav) return;
  const buttons = adminSideNav.querySelectorAll(".admin-nav-btn");
  buttons.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewId);
  });
};

if (adminSideNav && adminViews.length > 0) {
  adminSideNav.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const button = target.closest(".admin-nav-btn");
    if (!(button instanceof HTMLButtonElement)) return;

    const viewId = button.dataset.view;
    if (!viewId) return;
    activateAdminView(viewId);
  });

  const firstButton = adminSideNav.querySelector(".admin-nav-btn.active") || adminSideNav.querySelector(".admin-nav-btn");
  const initialView = firstButton instanceof HTMLButtonElement ? firstButton.dataset.view : "overview";
  if (initialView) {
    activateAdminView(initialView);
  }
}
