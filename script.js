document.addEventListener("DOMContentLoaded", () => {
  /* ===========================
     Footer Subscribe button
  =========================== */
  const subscribeBtn = document.querySelector("#subscribeBtn");
  if (subscribeBtn) {
    subscribeBtn.addEventListener("click", () => {
      alert("Thank you for subscribing.");
    });
  }

  /* ===========================
     Shopping Cart (sessionStorage)
  =========================== */
  const CART_KEY = "abc_cart_items";

  function getCart() {
    const raw = sessionStorage.getItem(CART_KEY);
    try {
      return raw ? JSON.parse(raw) : [];
    } catch {
      sessionStorage.removeItem(CART_KEY);
      return [];
    }
  }

  function setCart(items) {
    sessionStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  function addToCart(itemName) {
    const cart = getCart();
    cart.push(itemName);
    setCart(cart);
  }

  function clearCart() {
    sessionStorage.removeItem(CART_KEY);
  }

  function renderCart() {
    const list = document.getElementById("cartItemsList");
    if (!list) return;

    const cart = getCart();
    list.innerHTML = "";

    if (cart.length === 0) {
      const li = document.createElement("li");
      li.textContent = "Your cart is empty.";
      list.appendChild(li);
      return;
    }

    cart.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
  }

  function openCartModal() {
    const modal = document.getElementById("cartModal");
    if (!modal) return;

    renderCart();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeCartModal() {
    const modal = document.getElementById("cartModal");
    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  // Add to Cart buttons (Gallery)
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.dataset.item;
      if (!item) {
        alert("Missing data-item on this button (example: data-item='Yoga Mat').");
        return;
      }
      addToCart(item);
      alert(`${item} added to the cart.`);
    });
  });

  // View Cart button opens modal
  const viewCartBtn = document.querySelector("#viewCartBtn");
  if (viewCartBtn) {
    viewCartBtn.addEventListener("click", openCartModal);
  }

  // Modal close button
  const closeCartBtn = document.querySelector("#closeCartBtn");
  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", closeCartModal);
  }

  // Clear Cart (must clear sessionStorage)
  const clearCartBtn = document.querySelector("#clearCartBtn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      clearCart();
      renderCart();
      alert("Cart cleared.");
    });
  }

  // Process Order (must clear sessionStorage)
  const processOrderBtn = document.querySelector("#processOrderBtn");
  if (processOrderBtn) {
    processOrderBtn.addEventListener("click", () => {
      clearCart();
      renderCart();
      alert("Thank you for your order.");
      closeCartModal();
    });
  }

  // Optional: clicking modal background closes it
  const cartModal = document.getElementById("cartModal");
  if (cartModal) {
    cartModal.addEventListener("click", (e) => {
      if (e.target === cartModal) closeCartModal();
    });
  }

  /* ===========================
     Contact Form (localStorage)
  =========================== */
  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = {
        name: document.querySelector("#name")?.value.trim() || "",
        email: document.querySelector("#email")?.value.trim() || "",
        phone: document.querySelector("#phone")?.value.trim() || "",
        message: document.querySelector("#message")?.value.trim() || "",
        // Your checkbox is name="customPlan" (no id), so grab it by name:
        customOrder: Boolean(document.querySelector('input[name="customPlan"]')?.checked),
        submittedAt: new Date().toISOString(),
      };

      // Save each submission with a unique key
      const key = `abc_contact_${Date.now()}`;
      localStorage.setItem(key, JSON.stringify(data));

      alert("Thank you for your message. Your information was saved.");
      contactForm.reset();
    });
  }
});