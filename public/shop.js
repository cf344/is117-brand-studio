"use strict";

const readSaved = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(`off-hours:${key}`)) ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(`off-hours:${key}`, JSON.stringify(value));
  } catch {
    // The demo remains usable when browser storage is unavailable.
  }
};

(() => {
  const form = document.querySelector("#product-form");
  if (!form && !document.querySelector("#bag-items")) return;

  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const clearBag = document.querySelector("#clear-bag");
  const checkout = document.querySelector("#checkout");
  const summary = document.querySelector("#checkout-summary");
  const placeOrder = document.querySelector("#place-order");
  const history = document.querySelector("#order-history");
  const confirmation = document.querySelector("#order-confirmation");
  const details = document.querySelector("#checkout-details");
  const review = document.querySelector("#checkout-review");
  const customer = document.querySelector("#customer-summary");
  const showDetails = () => {
    if (!details) return;
    details.hidden = false;
    review.hidden = true;
  };
  details?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!details.reportValidity() || !bag.length) return;
    const data = new FormData(details);
    customer.textContent = `${data.get("full-name")} · ${data.get("email")} · ${data.get("address")}`;
    details.hidden = true;
    review.hidden = false;
    placeOrder.focus();
  });
  document.querySelector("#edit-details")?.addEventListener("click", () => {
    showDetails();
    details.querySelector("input").focus();
  });
  const savedOrders = readSaved("orders", []);
  const orders = Array.isArray(savedOrders) ? savedOrders : [];
  const renderOrders = () => {
    if (!history) return;
    history.replaceChildren();
    orders.forEach((order) => {
      const item = document.createElement("li");
      item.textContent = `${order.id} · ${order.date} · ${order.items.join(", ")} · ${String.fromCharCode(36)}${order.total}`;
      history.append(item);
    });
  };
  const sizes = ["S", "M", "L", "XL"];
  const savedBag = readSaved("bag", []);
  const bag = Array.isArray(savedBag)
    ? savedBag.filter((size) => sizes.includes(size))
    : [];
  const savedSize = readSaved("size", "");
  form?.querySelectorAll('input[name="size"]').forEach((input) => {
    input.checked = input.value === savedSize;
  });

  const renderBag = () => {
    bagCount.textContent = String(bag.length);
    if (clearBag) clearBag.disabled = bag.length === 0;
    if (checkout) checkout.disabled = bag.length === 0;
    if (placeOrder) placeOrder.disabled = bag.length === 0;
    if (summary) {
      summary.textContent = bag.length
        ? `${bag.length} shirt(s) · Sizes: ${bag.join(", ")} · Total: ${String.fromCharCode(36)}${bag.length * 28}`
        : "Your bag is empty.";
    }
    const total = document.querySelector("#bag-total");
    if (total) {
      total.textContent = `Subtotal: ${String.fromCharCode(36)}${(bag.length * 28).toFixed(2)}`;
    }
    if (!bagItems) return;
    bagItems.replaceChildren();
    sizes.forEach((size) => {
      const quantity = bag.filter((item) => item === size).length;
      if (!quantity) return;
      const item = document.createElement("li");
      item.textContent = `White T-shirt · Size ${size} · Quantity ${quantity}`;
      if (document.querySelector("#bag-total")) {
        for (const delta of [-1, 1]) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "quantity-button";
          button.textContent = delta < 0 ? "−" : "+";
          button.setAttribute(
            "aria-label",
            `${delta < 0 ? "Decrease" : "Increase"} quantity of size ${size}`,
          );
          button.addEventListener("click", () => {
            if (delta < 0) bag.splice(bag.indexOf(size), 1);
            else bag.push(size);
            save("bag", bag);
            renderBag();
            bagStatus.textContent = "Shopping bag updated.";
          });
          item.append(button);
        }
      }
      bagItems.append(item);
    });
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form?.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form?.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      form?.querySelector('input[name="size"]').focus();
      return;
    }

    sizeError.hidden = true;
    bag.push(selected.value);
    save("bag", bag);
    save("size", selected.value);
    renderBag();
    const itemWord = bag.length === 1 ? "item" : "items";
    bagStatus.textContent = `Added a white T-shirt in size ${selected.value}. Your demo bag has ${bag.length} ${itemWord}.`;
  });

  form?.addEventListener("change", () => {
    save(
      "size",
      form?.querySelector('input[name="size"]:checked')?.value ?? "",
    );
    sizeError.hidden = true;
    form?.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  clearBag?.addEventListener("click", () => {
    bag.length = 0;
    if (details) {
      details.reset();
      customer.textContent = "";
      showDetails();
      document.querySelector("#checkout-panel").hidden = true;
      save("checkout-open", false);
    }
    save("bag", bag);
    renderBag();
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form?.querySelector('input[name="size"]:checked')?.focus();
  });
  checkout?.addEventListener("click", () => {
    document.querySelector("#checkout-panel").hidden = false;
    save("checkout-open", true);
    if (details) {
      showDetails();
      details.querySelector("input").focus();
    } else {
      placeOrder.focus();
    }
  });
  placeOrder?.addEventListener("click", () => {
    if (!bag.length) return;
    if (details && (review.hidden || !details.checkValidity())) return;
    const order = {
      id: `OH-${crypto.randomUUID()}`,
      date: new Date().toLocaleDateString(),
      items: sizes
        .filter((size) => bag.includes(size))
        .map(
          (size) =>
            `White T-shirt, size ${size} × ${bag.filter((item) => item === size).length}`,
        ),
      total: bag.length * 28,
    };
    const nextOrders = [order, ...orders];
    try {
      localStorage.setItem("off-hours:orders", JSON.stringify(nextOrders));
      localStorage.setItem("off-hours:bag", "[]");
    } catch {
      confirmation.textContent =
        "Unable to save your order. Please enable browser storage.";
      return;
    }
    orders.unshift(order);
    bag.length = 0;
    renderBag();
    renderOrders();
    confirmation.textContent = `Order confirmed: ${order.id}. No payment collected.`;
    bagStatus.textContent = "Your demo order is complete.";
    document.querySelector("#checkout-panel").hidden = true;
    details?.reset();
    if (customer) customer.textContent = "";
    showDetails();
    save("checkout-open", false);
  });
  renderOrders();
  if (orders.length && confirmation) {
    confirmation.textContent = `Last demo order: ${orders[0].id}. No payment collected.`;
  }
  if (bag.length && readSaved("checkout-open", false) && checkout) {
    document.querySelector("#checkout-panel").hidden = false;
  }
  renderBag();
  if (bag.length) {
    bagStatus.textContent = "Your saved demo bag has been restored.";
  }
})();

// An optional, reversible styling choice; no purchase requirement.
(() => {
  const choices = document.querySelectorAll("[data-outfit]");
  const result = document.querySelector("#outfit-result");
  const next = document.querySelector("#outfit-next");
  const reset = document.querySelector("#reset-outfit");
  if (!result || !next || !reset) return;
  const suggestions = {
    simple:
      "You chose to keep it simple. Start with the white tee, your everyday jeans and familiar shoes.",
    layer:
      "You chose to add a layer. Start with the white tee and an open shirt or jacket you already own.",
  };
  choices.forEach((button) => {
    button.addEventListener("click", () => {
      choices.forEach((choice) => {
        choice.setAttribute("aria-pressed", String(choice === button));
      });
      save("outfit", button.dataset.outfit);
      result.textContent = suggestions[button.dataset.outfit];
      next.hidden = false;
      reset.hidden = false;
    });
  });
  const savedOutfit = readSaved("outfit", "");
  choices.forEach((button) => {
    if (button.dataset.outfit === savedOutfit) button.click();
  });
  reset.addEventListener("click", () => {
    save("outfit", "");
    choices.forEach((choice) => choice.setAttribute("aria-pressed", "false"));
    result.textContent =
      "No preference needed. All three ideas are yours to try.";
    next.hidden = true;
    reset.hidden = true;
    choices[0]?.focus();
  });
})();
