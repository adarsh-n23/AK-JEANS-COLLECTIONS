const products = [
  {
    name: "The Everyday Straight Jean",
    category: "Jeans",
    price: 1899,
    tag: "BESTSELLER",
    image: "photo-1516826957135-700dedea698c",
    alt: "A man wearing casual straight-leg jeans",
  },
  {
    name: "The Soft Cotton Shirt",
    category: "Shirts",
    price: 1499,
    tag: "JUST IN",
    image: "photo-1603252110481-7ba873bf42ab",
    alt: "Men's shirts in a relaxed fit",
  },
  {
    name: "The Off-Duty Tee",
    category: "T-Shirts",
    price: 799,
    tag: "",
    image: "photo-1521572163474-6864f9cf17ab",
    alt: "A man wearing a classic cotton crew-neck T-shirt",
  },
  {
    name: "The Go-Anywhere Jacket",
    category: "Jackets",
    price: 2799,
    tag: "JUST IN",
    image: "photo-1516257984-b1b4d707412e",
    alt: "A man wearing a timeless denim jacket",
  },
  {
    name: "The Relaxed Blue Jean",
    category: "Jeans",
    price: 1999,
    tag: "",
    image: "photo-1516826957135-700dedea698c",
    alt: "Relaxed-fit jeans on a men's outfit",
  },
  {
    name: "The Weekend Overshirt",
    category: "Shirts",
    price: 1699,
    tag: "BESTSELLER",
    image: "photo-1598033129183-c4f50c736f10",
    alt: "A men's shirt styled for a smart everyday look",
  },
  {
    name: "The Easy Day Tee",
    category: "T-Shirts",
    price: 899,
    tag: "",
    image: "photo-1627225924765-552d49cf47ad",
    alt: "A man wearing a comfortable everyday T-shirt",
  },
  {
    name: "The Classic Denim Jacket",
    category: "Jackets",
    price: 2499,
    tag: "",
    image: "photo-1523398002811-999ca8dec234",
    alt: "A man wearing a casual streetwear jacket",
  },
];

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const resultCount = document.querySelector(".result-count");
const emptyState = document.querySelector(".empty-state");
const toast = document.querySelector(".toast");
const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const floatingContact = document.createElement("nav");
floatingContact.className = "floating-contact";
floatingContact.setAttribute("aria-label", "Quick contact");
floatingContact.innerHTML = `
  <a class="floating-contact-link floating-call" href="tel:7033492004" aria-label="Call 7033492004" title="Call">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.46.56 3.58.11.34.03.73-.25 1.01l-2.19 2.2Z" /></svg>
  </a>
  <a class="floating-contact-link floating-whatsapp" href="https://wa.me/917033492004" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.82 9.82 0 0 0-8.37 14.96L2.4 22l5.2-1.22A9.93 9.93 0 0 0 12.04 22a10 10 0 0 0 0-20Zm0 18.18a8.16 8.16 0 0 1-4.16-1.14l-.3-.18-3.08.72.74-3-.2-.31a8.17 8.17 0 1 1 7 3.91Zm4.49-6.12c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.12-.56.13s-.65.81-.8.98c-.14.16-.29.18-.54.05a6.72 6.72 0 0 1-2.01-1.24 7.5 7.5 0 0 1-1.39-1.73c-.15-.25-.02-.38.11-.5.12-.12.25-.3.38-.44.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.07-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.6c.12.16 1.77 2.7 4.3 3.8.6.26 1.07.42 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.48-.29Z" /></svg>
  </a>`;
document.body.append(floatingContact);
document.addEventListener("click", (event) => {
  if (event.detail === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ripple = document.createElement("span");
  ripple.className = "click-ripple";
  ripple.style.left = `${event.clientX}px`;
  ripple.style.top = `${event.clientY}px`;
  document.body.append(ripple);
  window.setTimeout(() => ripple.remove(), 600);
});
let activeCategory = new URLSearchParams(window.location.search).get("category") || "All";
let cartItems = Number(localStorage.getItem("ak-jeans-cart")) || 0;
let toastTimeout;

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function renderProducts() {
  if (!productGrid || !searchInput || !resultCount || !emptyState) return;

  const searchTerm = searchInput.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image-wrap">
            <img
              class="product-image"
              src="https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&q=80"
              alt="${product.alt}"
              loading="lazy"
            />
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
            <button class="quick-add" type="button" data-product="${product.name}">Add to bag&nbsp; +</button>
          </div>
          <div class="product-info">
            <div>
              <p class="product-name">${product.name}</p>
              <p class="product-category">${product.category}</p>
            </div>
            <p class="product-price">${formatPrice(product.price)}</p>
          </div>
        </article>
      `,
    )
    .join("");

  resultCount.textContent = `${visibleProducts.length} styles`;
  emptyState.hidden = visibleProducts.length !== 0;
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2400);
}

if (searchInput) {
  searchInput.value = new URLSearchParams(window.location.search).get("q") || "";
  searchInput.addEventListener("input", renderProducts);
}

document.querySelectorAll(".filter-button").forEach((button) => {
  if (button.dataset.filter === activeCategory) {
    document.querySelector(".filter-button.selected")?.classList.remove("selected");
    button.classList.add("selected");
  }

  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    document.querySelector(".filter-button.selected")?.classList.remove("selected");
    button.classList.add("selected");
    renderProducts();
  });
});

if (productGrid) {
  productGrid.addEventListener("click", (event) => {
    const addButton = event.target.closest(".quick-add");
    if (!addButton) return;

    cartItems += 1;
    localStorage.setItem("ak-jeans-cart", String(cartItems));
    if (cartCount) cartCount.textContent = String(cartItems);
    if (cartButton) {
      cartButton.setAttribute("aria-label", `Shopping bag, ${cartItems} ${cartItems === 1 ? "item" : "items"}`);
    }
    showToast(`${addButton.dataset.product} added to your bag`);
  });
}

if (cartCount) cartCount.textContent = String(cartItems);
if (cartButton) {
  cartButton.setAttribute("aria-label", `Shopping bag, ${cartItems} ${cartItems === 1 ? "item" : "items"}`);
  cartButton.addEventListener("click", () => {
    showToast(cartItems ? `Your bag has ${cartItems} ${cartItems === 1 ? "item" : "items"}` : "Your bag is ready for something good");
  });
}

document.querySelectorAll(".search-box").forEach((searchForm) => {
  searchForm.addEventListener("submit", (event) => {
    if (window.matchMedia("(max-width: 720px)").matches && !searchForm.classList.contains("search-open")) {
      event.preventDefault();
      searchForm.classList.add("search-open");
      searchInput?.focus();
    }
  });
});

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.target && link.target !== "_self") return;

  const destination = new URL(link.href, window.location.href);
  const currentDirectory = window.location.pathname.slice(0, window.location.pathname.lastIndexOf("/") + 1);
  const destinationDirectory = destination.pathname.slice(0, destination.pathname.lastIndexOf("/") + 1);
  if (
    destination.protocol !== window.location.protocol ||
    destinationDirectory !== currentDirectory ||
    destination.pathname === window.location.pathname
  ) return;

  event.preventDefault();
  document.body.classList.add("page-leaving");
  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200;
  window.setTimeout(() => window.location.assign(destination.href), delay);
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const message = [
      "AK JEANS COLLECTIONS - Customer Enquiry",
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      String(formData.get("message")),
    ].join("\n");
    const whatsappUrl = `https://wa.me/917033492004?text=${encodeURIComponent(message)}`;
    showToast("Opening WhatsApp with your enquiry");
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
renderProducts();
