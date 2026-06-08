const imagePath = (file) => `image/${encodeURIComponent(file)}`;

const products = [
  { id: "black-charcoal", category: "Snack & Best Seller", name: "Black Charcoal", desc: "Snack signature dengan karakter rasa manis gurih.", price: 12000, image: imagePath("BLACK CHARCOAL.png") },
  { id: "mix-platter", category: "Snack & Best Seller", name: "Mix Platter", desc: "Paket lengkap untuk sharing saat nongkrong.", price: 14000, image: imagePath("MIX PLATER.PNG") },
  { id: "french-fries", category: "Snack & Best Seller", name: "French Fries", desc: "Kentang renyah dengan seasoning gurih.", price: 10000, image: imagePath("FRENCH FRIES.PNG") },
  { id: "cireng", category: "Snack & Best Seller", name: "Cireng (4 pcs)", desc: "Camilan kenyal gurih dengan saus pedas.", price: 10000, image: imagePath("CIRENG.PNG") },
  { id: "samosa", category: "Snack & Best Seller", name: "Samosa (3 pcs)", desc: "Kulit renyah dengan isian berbumbu.", price: 10000, image: imagePath("SAMOSA.PNG") },
  { id: "tahu-walik", category: "Snack & Best Seller", name: "Tahu Walik (5 pcs)", desc: "Tahu crispy favorit semua suasana.", price: 10000, image: imagePath("TAHU WALIK.png") },
  { id: "churros", category: "Snack & Best Seller", name: "Churros", desc: "Churros hangat dengan tekstur renyah.", price: 10000, image: imagePath("CHURROS.PNG") },
  { id: "dimsum-goreng", category: "Snack & Best Seller", name: "Dimsum Goreng (3 pcs)", desc: "Dimsum goreng praktis dan gurih.", price: 10000, image: imagePath("DIMSUM GORENG.jpeg") },
  { id: "udang-keju", category: "Snack & Best Seller", name: "Udang Keju (3 pcs)", desc: "Perpaduan udang dan keju yang creamy.", price: 10000, image: imagePath("UDANG KEJU.PNG") },
  { id: "udang-rambutan", category: "Snack & Best Seller", name: "Udang Rambutan (3 pcs)", desc: "Crispy di luar, lembut di dalam.", price: 10000, image: imagePath("UDANG RAMBUTAN.PNG") },
  { id: "risol-matcha", category: "Signature Risol Series", name: "Risol Matcha", desc: "Risol premium dengan isian matcha lembut.", price: 3000, image: imagePath("RISOL MATCHA.png") },
  { id: "risol-strawberry", category: "Signature Risol Series", name: "Risol Strawberry", desc: "Rasa manis segar yang ringan.", price: 3000, image: imagePath("RISOL STRAWBERRY.PNG") },
  { id: "risol-taro", category: "Signature Risol Series", name: "Risol Taro", desc: "Isian taro creamy dengan aroma khas.", price: 3000, image: imagePath("RISOL TARO.PNG") },
  { id: "risol-coklat", category: "Signature Risol Series", name: "Risol Coklat", desc: "Manis coklat dalam kulit risol lembut.", price: 3000, image: imagePath("RISOL COKLAT.png") },
  { id: "risol-mayo", category: "Signature Risol Series", name: "Risol Mayo", desc: "Varian creamy favorit pelanggan.", price: 3000, image: imagePath("RISOL MAYO.png") },
  { id: "risol-oreo-tiramisu", category: "Signature Risol Series", name: "Risol Oreo Tiramisu", desc: "Risol dessert dengan sentuhan tiramisu.", price: 3000, image: imagePath("RISOL OREO TIRAMISU.PNG") },
  { id: "risol-bolognese", category: "Signature Risol Series", name: "Risol Bolognese", desc: "Isian gurih ala pasta yang rich.", price: 3000, image: imagePath("RISOL BOLOGNESE.png") },
  { id: "risol-mentai", category: "Signature Risol Series", name: "Risol Mentai", desc: "Saus mentai creamy dan savory.", price: 3000, image: imagePath("RISOL MENTAI.png") },
  { id: "risol-jamur-pedas", category: "Signature Risol Series", name: "Risol Ayam Jamur Pedas", desc: "Ayam jamur pedas untuk rasa lebih bold.", price: 3000, image: imagePath("RISOL JAMUR PEDAS.png") },
  { id: "oreo-creamy", category: "Oreo Series", name: "Oreo Creamy", desc: "Minuman oreo lembut dan manis.", price: 10000, image: imagePath("OREO CREAMY.png") },
  { id: "oreo-latte", category: "Oreo Series", name: "Oreo Latte", desc: "Oreo dengan sentuhan latte creamy.", price: 12000, image: imagePath("OREO LATTE.png") },
  { id: "milo-lava-oreo", category: "Oreo Series", name: "Milo Lava Oreo", desc: "Milo pekat dengan topping oreo.", price: 14000, image: imagePath("OREO LAVA MILO.png") },
  { id: "oreo-strawberry", category: "Oreo Series", name: "Oreo Strawberry", desc: "Oreo creamy dengan strawberry fresh.", price: 14000, image: imagePath("OREO STRAWBERRY.png") },
  { id: "milk-regal", category: "Regal Series", name: "Milk Regal", desc: "Susu creamy dengan biskuit regal.", price: 10000, image: imagePath("REGAL MILK.png") },
  { id: "regal-latte", category: "Regal Series", name: "Regal Latte", desc: "Latte lembut dengan aroma regal.", price: 12000, image: imagePath("REGAL LATTE.png") },
  { id: "matcha-latte", category: "Matcha Series", name: "Matcha Latte", desc: "Matcha creamy dengan rasa clean.", price: 10000, image: imagePath("MATCHA LATTE.png") },
  { id: "matcha-cookies", category: "Matcha Series", name: "Matcha Cookies", desc: "Matcha dengan sentuhan cookies.", price: 13000, image: imagePath("MATCHA COOKIES.png") },
  { id: "cloud-matcha", category: "Matcha Series", name: "Cloud Matcha", desc: "Matcha lembut dengan foam creamy.", price: 14000, image: imagePath("MATCHA CLOUD.png") },
  { id: "matcha-strawberry", category: "Matcha Series", name: "Matcha Strawberry", desc: "Matcha earthy berpadu strawberry.", price: 14000, image: imagePath("MATCHA STRAWBERRY.png") },
  { id: "matcha-regal", category: "Matcha Series", name: "Matcha Regal", desc: "Matcha creamy dengan biskuit regal.", price: 14000, image: imagePath("MATCHA REGAL.png") },
  { id: "es-kopi-susu-special", category: "Coffee & Signature Drinks", name: "Es Kopi Susu Special", desc: "Kopi susu creamy signature NAYOREO.", price: 12000, image: imagePath("ES KOPI SUSU SPECIAL.png") },
  { id: "pink-strawberry", category: "Coffee & Signature Drinks", name: "Pink Strawberry", desc: "Minuman segar strawberry yang playful.", price: 10000, image: imagePath("PINK STRAWBERRY.jpg") },
];

const bestSellerIds = ["mix-platter", "black-charcoal", "churros", "es-kopi-susu-special"];
const bestSellers = bestSellerIds.map((id, index) => ({ ...products.find((item) => item.id === id), size: index === 0 ? "large" : index === 1 ? "wide" : "" }));

const testimonials = [
  { quote: "Churrosnya renyah banget dan kopinya nagih!", name: "Alya, Mahasiswa" },
  { quote: "Risol mayo paling enak yang pernah aku coba.", name: "Raka, Pelanggan Setia" },
  { quote: "Tempat favorit buat nongkrong dan ngopi.", name: "Nisa, Content Creator" },
];

const galleryImages = products.slice(0, 12).map((item) => item.image);
const waBase = "https://wa.me/6282132551073?text=";
let cart = JSON.parse(localStorage.getItem("nayoreoCart") || "[]");

function formatRupiah(value) {
  return `Rp${value.toLocaleString("id-ID")}`;
}

function saveCart() {
  localStorage.setItem("nayoreoCart", JSON.stringify(cart));
}

function cartTotals() {
  return cart.reduce((totals, item) => {
    totals.items += item.qty;
    totals.price += item.price * item.qty;
    return totals;
  }, { items: 0, price: 0 });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderBestSellers() {
  const grid = document.getElementById("bestSellerGrid");
  grid.innerHTML = bestSellers.map((item) => `
    <article class="product-card ${item.size || ""}">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="product-card-content">
        <h3>${item.name}</h3>
        <p>${formatRupiah(item.price)}</p>
        <button class="btn add-cart-btn" type="button" data-id="${item.id}">Tambah ke Keranjang</button>
      </div>
    </article>
  `).join("");
}

function renderMenus(filter = "All") {
  const grid = document.getElementById("menuGrid");
  const selected = filter === "All" ? products : products.filter((item) => item.category === filter);

  grid.innerHTML = selected.map((item) => `
    <article class="menu-item">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="menu-item-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-meta">
          <span class="price">${formatRupiah(item.price)}</span>
          <button class="btn btn-small add-cart-btn" type="button" data-id="${item.id}">Tambah</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderTestimonials() {
  const track = document.getElementById("testimonialTrack");
  track.innerHTML = testimonials.map((item) => `
    <article class="testimonial-card">
      <div class="stars">5.0 / 5.0</div>
      <blockquote>"${item.quote}"</blockquote>
      <p>${item.name}</p>
    </article>
  `).join("");
}

function renderGallery() {
  const gallery = document.getElementById("galleryGrid");
  gallery.innerHTML = galleryImages.map((src, index) => `
    <button class="gallery-item" type="button" data-image="${src}" aria-label="Buka foto gallery ${index + 1}">
      <img src="${src}" alt="Gallery produk NAYOREO ${index + 1}" loading="lazy">
    </button>
  `).join("");
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartBadge = document.getElementById("cartBadge");
  const totalItems = document.getElementById("cartTotalItems");
  const subtotal = document.getElementById("cartSubtotal");
  const totalPay = document.getElementById("cartTotalPay");
  const progress = document.getElementById("cartProgress");
  const totals = cartTotals();

  cartBadge.textContent = totals.items;
  totalItems.textContent = totals.items;
  subtotal.textContent = formatRupiah(totals.price);
  totalPay.textContent = formatRupiah(totals.price);
  progress.style.width = `${Math.min(100, totals.items * 12.5)}%`;

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <div>
          <strong>🛒</strong>
          <h3>Keranjang masih kosong</h3>
          <p>Tambahkan beberapa menu favorit sebelum checkout.</p>
        </div>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>${formatRupiah(item.price)} x ${item.qty} = ${formatRupiah(item.price * item.qty)}</p>
        <div class="cart-controls">
          <button class="qty-btn" type="button" data-action="decrease" data-id="${item.id}">−</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" type="button" data-action="increase" data-id="${item.id}">+</button>
          <button class="remove-cart" type="button" data-action="remove" data-id="${item.id}">Hapus</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(productId, button) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} berhasil ditambahkan ke keranjang`);

  if (button) {
    button.classList.add("added");
    setTimeout(() => button.classList.remove("added"), 400);
  }
}

function updateCartItem(productId, action) {
  const item = cart.find((product) => product.id === productId);
  if (!item) return;

  if (action === "increase") item.qty += 1;
  if (action === "decrease") item.qty -= 1;
  if (action === "remove" || item.qty < 1) cart = cart.filter((product) => product.id !== productId);

  saveCart();
  renderCart();
}

function setupCart() {
  const cartToggle = document.getElementById("cartToggle");
  const cartClose = document.getElementById("cartClose");
  const cartSidebar = document.getElementById("cartSidebar");
  const cartOverlay = document.getElementById("cartOverlay");
  const checkout = document.getElementById("checkoutCart");

  const openCart = () => {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("show");
    cartOverlay.setAttribute("aria-hidden", "false");
  };

  const closeCart = () => {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("show");
    cartOverlay.setAttribute("aria-hidden", "true");
  };

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest(".add-cart-btn");
    if (addButton) addToCart(addButton.dataset.id, addButton);
  });

  document.getElementById("cartItems").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (button) updateCartItem(button.dataset.id, button.dataset.action);
  });

  checkout.addEventListener("click", () => {
    const totals = cartTotals();
    const note = document.getElementById("cartNote").value.trim();

    if (!cart.length) {
      showToast("Keranjang masih kosong");
      return;
    }

    const lines = cart.map((item) => `• ${item.name} x${item.qty} = ${formatRupiah(item.price * item.qty)}`).join("\n");
    const message = `Halo NAYOREO 👋\n\nSaya ingin memesan:\n\n${lines}\n\nTotal Item: ${totals.items}\nTotal Bayar: ${formatRupiah(totals.price)}\n\nCatatan:\n${note || "-"}\n\nMohon diproses, terima kasih.`;
    window.open(`${waBase}${encodeURIComponent(message)}`, "_blank");
  });

  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);
  renderCart();
}

function setupNavbar() {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 28);
  updateHeader();
  window.addEventListener("scroll", updateHeader);

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupFilters() {
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderMenus(button.dataset.filter);
    });
  });
}

function setupTestimonials() {
  const track = document.getElementById("testimonialTrack");
  let index = 0;

  setInterval(() => {
    index = (index + 1) % testimonials.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  }, 4200);
}

function setupGalleryPopup() {
  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightboxImage");
  const close = document.getElementById("closeLightbox");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      image.src = item.dataset.image;
      lightbox.classList.add("show");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closePopup = () => {
    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");
    image.src = "";
  };

  close.addEventListener("click", closePopup);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closePopup();
  });
}

function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".section-reveal").forEach((section) => observer.observe(section));
}

function setupCounter() {
  const counters = document.querySelectorAll("[data-counter]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter);
      let current = 0;
      const steps = 42;
      const increment = target / steps;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = target % 1 === 0 ? Math.round(current) : current.toFixed(1);
      }, 24);
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach((counter) => observer.observe(counter));
}

function setupThemeToggle() {
  const themeToggle = document.querySelector("#themeToggle"); // Ambil tombol toggle dari navbar.
  const savedTheme = localStorage.getItem("theme"); // Ambil preferensi tema yang pernah disimpan.
  const applyTheme = (theme) => { // Buat fungsi kecil untuk menerapkan tema yang dipilih.
    const isDark = theme === "dark"; // Cek apakah tema yang dipilih adalah dark mode.
    document.body.classList.toggle("dark-mode", isDark); // Toggle class dark-mode pada body.
    themeToggle.textContent = isDark ? "☀" : "🌙"; // Ubah ikon tombol sesuai mode aktif.
    themeToggle.setAttribute("aria-label", isDark ? "Aktifkan light mode" : "Aktifkan dark mode"); // Ubah label aksesibilitas tombol.
  }; // Tutup fungsi penerapan tema.
  applyTheme(savedTheme === "dark" ? "dark" : "light"); // Terapkan tema terang sebagai default saat halaman dimuat.
  themeToggle.addEventListener("click", () => { // Tambahkan event listener click pada tombol toggle.
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark"; // Tentukan tema berikutnya dari kondisi body sekarang.
    localStorage.setItem("theme", nextTheme); // Simpan preferensi tema ke localStorage dengan key theme.
    applyTheme(nextTheme); // Terapkan tema baru ke halaman.
  }); // Tutup event listener tombol tema.
}

function setupExtras() {
  const backTop = document.getElementById("backTop");

  window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 520);
  });

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  window.addEventListener("load", () => {
    setTimeout(() => document.getElementById("loader").classList.add("hidden"), 450);
  });
}

renderBestSellers();
renderMenus();
renderTestimonials();
renderGallery();
setupNavbar();
setupFilters();
setupTestimonials();
setupGalleryPopup();
setupScrollReveal();
setupCounter();
setupThemeToggle();
setupCart();
setupExtras();
