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
    const subject = encodeURIComponent(`Enquiry from ${formData.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`,
    );
    showToast("Opening your email app to send the enquiry");
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
renderProducts();
