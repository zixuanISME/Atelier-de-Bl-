const cakeSlides = [
  {
    eyebrow: "Signature slice",
    title: "Peach Blossom Oolong",
    description: "Delicate oolong tea-infused sponge layered with sweet, juicy peach compote and light cream.",
    price: "RM 129",
    image: "image/Oolong Peach.jpg",
    alt: "Peach Blossom Oolong cake"
  },
  {
    eyebrow: "Tea room favorite",
    title: "Citrus Mango",
    description: "Sweet tropical mango meets bright sun-ripened orange. Layered with soft vanilla sponge, fresh fruit compote, and elegant cream dollops.",
    price: "RM 118",
    image: "image/Mango Orange.jpg",
    alt: "Citrus Mango"
  },
  {
    eyebrow: "Golden classic",
    title: "Strawberry Lover",
    description: "A minimalist masterpiece featuring a silky vanilla bean cream center, ringed perfectly by a crown of fresh, juicy strawberries and whimsical sugar daisies.",
    price: "RM 138",
    image: "image/Strawberry Lover.jpg",
    alt: "Strawberry Lover"
  }
];

document.querySelectorAll("[data-cake-carousel]").forEach((carousel) => {
  let currentSlide = 0;
  const image = carousel.querySelector("[data-carousel-image]");
  const eyebrow = carousel.querySelector("[data-carousel-eyebrow]");
  const title = carousel.querySelector("[data-carousel-title]");
  const description = carousel.querySelector("[data-carousel-description]");
  const price = carousel.querySelector("[data-carousel-price]");
  const previousButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");

  function renderSlide(direction = "next") {
    const slide = cakeSlides[currentSlide];
    carousel.classList.remove("is-panning-next", "is-panning-prev");
    void carousel.offsetWidth;
    carousel.classList.add(direction === "next" ? "is-panning-next" : "is-panning-prev");
    image.src = slide.image;
    image.alt = slide.alt;
    eyebrow.textContent = slide.eyebrow;
    title.textContent = slide.title;
    description.textContent = slide.description;
    price.textContent = slide.price;
  }

  previousButton.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + cakeSlides.length) % cakeSlides.length;
    renderSlide("prev");
  });

  nextButton.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % cakeSlides.length;
    renderSlide("next");
  });

  renderSlide("next");
});

const CART_STORAGE_KEY = "atelierDeBleCart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartIndicators();
}

function updateCartIndicators() {
  const hasItems = Object.values(getCart()).some((item) => item.quantity > 0);

  document.querySelectorAll(".cart-link").forEach((link) => {
    link.classList.toggle("has-items", hasItems);
    let badge = link.querySelector(".cart-badge");

    if (hasItems && !badge) {
      badge = document.createElement("span");
      badge.className = "cart-badge";
      badge.setAttribute("aria-hidden", "true");
      link.appendChild(badge);
    } else if (!hasItems && badge) {
      badge.remove();
    }
  });
}

function getProductDetails(controls) {
  const card = controls.closest(".menu-product-card, .cake-list-item");
  const priceText = card.querySelector("strong, .cake-price").textContent;
  const image = card.querySelector("img");

  return {
    name: card.querySelector("h3").textContent.trim(),
    price: Number(priceText.replace(/[^0-9.]/g, "")),
    image: image.getAttribute("src"),
    alt: image.getAttribute("alt")
  };
}

function renderCheckout() {
  const container = document.querySelector(".summary-items");
  if (!container) return;

  const cart = getCart();
  const items = Object.values(cart).filter((item) => item.quantity > 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  container.innerHTML = items.length
    ? items.map((item) => `
        <div class="summary-item">
          <img src="${item.image}" alt="${item.alt}">
          <div>
            <h3>${item.name}</h3>
            <p>Quantity: ${item.quantity}</p>
            <p>RM ${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        </div>`).join("")
    : "<p class=\"empty-cart-message\">Your cart is empty. Choose something delicious from our menu.</p>";

  document.querySelector("[data-subtotal]").textContent = `RM ${subtotal.toFixed(2)}`;
  document.querySelector("[data-total]").textContent = `RM ${subtotal.toFixed(2)}`;
}

document.querySelectorAll(".cart-controls").forEach((controls) => {
  const buttons = controls.querySelectorAll("button");
  const quantity = controls.querySelector("span");
  const addToCartButton = controls.querySelector(".add-cart-btn");
  const decreaseButton = buttons[0];
  const increaseButton = buttons[1];

  const product = getProductDetails(controls);
  const cart = getCart();
  quantity.textContent = cart[product.name]?.quantity || 0;

  function updateQuantity(newQuantity) {
    const nextCart = getCart();
    if (newQuantity === 0) delete nextCart[product.name];
    else nextCart[product.name] = { ...product, quantity: newQuantity };
    saveCart(nextCart);
    quantity.textContent = newQuantity;
  }

  decreaseButton.addEventListener("click", () => {
    updateQuantity(Math.max(0, Number(quantity.textContent) - 1));
  });

  increaseButton.addEventListener("click", () => {
    updateQuantity(Number(quantity.textContent) + 1);
  });

  addToCartButton.addEventListener("click", () => {
    window.location.href = "checkout.html";
  });
});

renderCheckout();
updateCartIndicators();

const searchDestinations = [
  { keywords: ["melon", "melon bun"], url: "menu.html#melon-bun" },
  { keywords: ["corn", "cheesy", "corn cheesy bun"], url: "menu.html#corn-cheesy-bun" },
  { keywords: ["matcha", "matcha heaven"], url: "menu.html#matcha-heaven" },
  { keywords: ["sugar", "palmier"], url: "menu.html#sugar-palmier-bun" },
  { keywords: ["choco", "chocolate", "croissant", "belgian"], url: "menu.html#belgian-choco-croissant" },
  { keywords: ["cafe", "coffee", "cream bun"], url: "menu.html#cafe-cream-bun" },
  { keywords: ["almond", "hazelnut", "classic almond"], url: "menu.html#classic-almond-croissant" },
  { keywords: ["raisin", "danish", "glazed"], url: "menu.html#glazed-raisin-danish" },
  { keywords: ["peach", "oolong", "peach blossom"], url: "menu.html#peach-blossom-oolong" },
  { keywords: ["mango", "citrus", "orange"], url: "menu.html#citrus-mango" },
  { keywords: ["strawberry"], url: "menu.html#strawberry-lover" },
  { keywords: ["yam", "taro", "lavender", "velvet taro"], url: "menu.html#velvet-taro-lavender" },
  { keywords: ["contact", "whatsapp", "instagram", "facebook"], url: "contact.html#contact-section-target" },
  { keywords: ["about", "home", "homepage"], url: "index.html#about" },
  { keywords: ["bread", "bun", "pastry"], url: "menu.html#breads" },
  { keywords: ["cake", "menu"], url: "menu.html#cakes" }
];

document.querySelectorAll(".search-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = form.querySelector("input").value.trim().toLowerCase();
    const destination = searchDestinations.find(({ keywords }) =>
      keywords.some((keyword) => query.includes(keyword) || keyword.includes(query))
    );

    if (destination) window.location.href = destination.url;
  });
});

document.querySelectorAll(".question-form").forEach((form) => {
  const successMessage = form.querySelector(".form-success-message");
  let messageTimer;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    successMessage.classList.add("is-visible");

    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => {
      successMessage.classList.remove("is-visible");
    }, 3500);
  });
});
