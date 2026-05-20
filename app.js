const themeToggle = document.querySelector("#themeToggle");
const themeLabel = document.querySelector("#themeLabel");
const particleField = document.querySelector("#particleField");
const currentPage = document.body.dataset.page;

const serviceTypes = {
  "home-cleaning": "Home cleaning",
  "child-care": "Child care",
  "elder-care": "Elder care",
  errands: "Errands",
  cooking: "Cooking"
};

const cities = {
  casablanca: "Casablanca",
  marrakech: "Marrakech",
  rabat: "Rabat",
  tanger: "Tangier"
};

// بيانات تجريبية لبطاقات الإعلانات في الصفحة الرئيسية.
const defaultAds = [
  {
    id: "ad-1",
    owner: "Nora Services",
    delegate: "Amine",
    lastSeen: "Online 12 minutes ago",
    title: "Morning apartment cleaning",
    type: "home-cleaning",
    city: "casablanca",
    phone: "+212 612 345 780",
    viewsBase: 124,
    approved: true,
    approvedBy: "Admin Lina",
    hostedBy: "Admin Lina",
    description: "Careful morning cleaning for apartments, kitchens, and living rooms with organized timing and clear communication.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "ad-2",
    owner: "Yassine Helper",
    delegate: "Salma",
    lastSeen: "Online 1 hour ago",
    title: "City errands by appointment",
    type: "errands",
    city: "rabat",
    phone: "+212 661 200 411",
    viewsBase: 88,
    approved: true,
    approvedBy: "Admin Lina",
    hostedBy: "Admin Youssef",
    description: "Reliable support for documents, shopping, pickups, and quick city errands with updates during the task.",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "ad-3",
    owner: "Mina Care",
    delegate: "Karim",
    lastSeen: "Online yesterday",
    title: "Warm child care visits",
    type: "child-care",
    city: "marrakech",
    phone: "+212 699 018 443",
    viewsBase: 156,
    approved: true,
    approvedBy: "Admin Youssef",
    hostedBy: "Admin Youssef",
    description: "Friendly child care support for short visits, homework time, and calm indoor activities.",
    images: [
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "ad-4",
    owner: "Atlas Home Support",
    delegate: "Hind",
    lastSeen: "Online today",
    title: "Meal prep and home cooking",
    type: "cooking",
    city: "tanger",
    phone: "+212 607 540 118",
    viewsBase: 72,
    approved: true,
    approvedBy: "Admin Lina",
    hostedBy: "Admin Lina",
    description: "Simple home cooking, weekly meal preparation, and kitchen cleanup for families and busy schedules.",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "ad-5",
    owner: "Rabat Care Desk",
    delegate: "Omar",
    lastSeen: "Online 3 hours ago",
    title: "Elder care companion",
    type: "elder-care",
    city: "rabat",
    phone: "+212 650 909 344",
    viewsBase: 201,
    approved: true,
    approvedBy: "Admin Samir",
    hostedBy: "Admin Samir",
    description: "Companion visits, light assistance, and gentle daily support with respectful communication.",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "ad-6",
    owner: "Casa Quick Help",
    delegate: "Imane",
    lastSeen: "Online 30 minutes ago",
    title: "Fast indoor task support",
    type: "home-cleaning",
    city: "casablanca",
    phone: "+212 677 801 225",
    viewsBase: 93,
    approved: true,
    approvedBy: "Admin Samir",
    hostedBy: "Admin Lina",
    description: "Short indoor tasks, room resets, and fast home organization with a clean finish.",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80"
    ]
  }
];

const usersKey = "stayrhub-users";
const themeKey = "stayrhub-theme";
const adsKey = "stayrhub-created-ads";
const visitorKey = "stayrhub-visitor";
const viewsKey = "stayrhub-ad-views";

// قراءة المستخدمين من التخزين المحلي لاستخدامها في التحقق من الاسم الفريد.
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(usersKey)) || [];
  } catch {
    return [];
  }
}

// حفظ المستخدمين محليا حتى يعمل التحقق من تكرار الاسم بدون خادم.
function saveUsers(users) {
  localStorage.setItem(usersKey, JSON.stringify(users));
}

// قراءة الإعلانات التي أنشأها المستخدم ودمجها مع الإعلانات الافتراضية.
function getCreatedAds() {
  try {
    return JSON.parse(localStorage.getItem(adsKey)) || [];
  } catch {
    return [];
  }
}

function normalizeAd(ad) {
  const fallbackImage = ad.image || "ozVVL.jpg";
  return {
    ...ad,
    owner: ad.owner || ad.title || "StayrHub Account",
    delegate: ad.delegate || "StayrHub Delegate",
    lastSeen: ad.lastSeen || ad.age || "Online today",
    phone: ad.phone || "+212 600 000 000",
    viewsBase: Number(ad.viewsBase || 0),
    approved: ad.approved !== false,
    approvedBy: ad.approvedBy || "Admin Lina",
    hostedBy: ad.hostedBy || ad.approvedBy || "Admin Lina",
    type: serviceTypes[ad.type] ? ad.type : "home-cleaning",
    images: Array.isArray(ad.images) && ad.images.length ? ad.images : [fallbackImage]
  };
}

function getAds() {
  return [...getCreatedAds(), ...defaultAds].map(normalizeAd);
}

function getApprovedAds() {
  return getAds().filter((ad) => ad.approved);
}

function saveCreatedAd(ad) {
  localStorage.setItem(adsKey, JSON.stringify([ad, ...getCreatedAds()]));
}

function findAd(id) {
  return getAds().find((ad) => ad.id === id);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function imageStyle(image) {
  const safeImage = String(image || "ozVVL.jpg").replaceAll("'", "%27").replaceAll('"', "%22");
  if (safeImage.startsWith("linear-gradient")) return safeImage;
  return `linear-gradient(135deg, rgba(255,77,184,.34), rgba(0,0,0,.18)), url('${safeImage}')`;
}

function imageSrc(image) {
  const value = String(image || "ozVVL.jpg");
  return value.startsWith("linear-gradient") ? "ozVVL.jpg" : value;
}

function phonePreview(phone) {
  const clean = String(phone);
  return clean.length > 6 ? `${clean.slice(0, 6)} *** ***` : "***";
}

function getViewerId() {
  const session = JSON.parse(localStorage.getItem("stayrhub-session") || "null");
  if (session?.username) return `account:${session.username.toLowerCase()}`;

  let visitor = localStorage.getItem(visitorKey);
  if (!visitor) {
    visitor = `visitor-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    localStorage.setItem(visitorKey, visitor);
  }
  return visitor;
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem("stayrhub-session"));
  } catch {
    return null;
  }
}

function getViews() {
  try {
    return JSON.parse(localStorage.getItem(viewsKey)) || {};
  } catch {
    return {};
  }
}

function registerView(ad) {
  const views = getViews();
  const viewer = getViewerId();
  const viewers = new Set(views[ad.id] || []);
  viewers.add(viewer);
  views[ad.id] = [...viewers];
  localStorage.setItem(viewsKey, JSON.stringify(views));
  return ad.viewsBase + viewers.size;
}

// تطبيق الثيم الحالي وحفظه ليبقى كما اختاره المستخدم عند إعادة فتح الموقع.
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(themeKey, theme);
  themeLabel.textContent = theme === "dark" ? "Dark" : "Light";
}

// اختيار الثيم المحفوظ أو الاعتماد على تفضيل النظام عند أول زيارة.
function initTheme() {
  const stored = localStorage.getItem(themeKey);
  const preferred = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  setTheme(stored || preferred);
}

// تمييز رابط الصفحة الحالية في شريط التنقل.
function setActiveLink() {
  document.querySelectorAll("[data-page-link]").forEach((link) => {
    link.classList.toggle("active", link.dataset.pageLink === currentPage);
  });
}

// تحديث حالة الحقل بصريا: صحيح، خاطئ، أو فارغ.
function setFieldState(input, type, text) {
  const field = input.closest(".field");
  const message = field.querySelector(".message");
  field.classList.remove("valid", "invalid");
  if (type) field.classList.add(type);
  message.textContent = text || "";
}

// إظهار أو إخفاء حركة التحميل داخل الأزرار.
function setLoading(button, loading) {
  button.classList.toggle("loading", loading);
  button.disabled = loading;
}

// التحقق من أن كلمة المرور لا تقل عن 8 أحرف.
function validatePassword(input) {
  if (input.value.trim().length < 8) {
    setFieldState(input, "invalid", "Password needs at least 8 characters.");
    return false;
  }
  setFieldState(input, "valid", "Password looks good.");
  return true;
}

// التحقق من اسم المستخدم، ومع صفحة التسجيل يتم التأكد أنه غير مكرر.
function validateUsername(input, shouldBeUnique) {
  const username = input.value.trim();
  const exists = getUsers().some((user) => user.username.toLowerCase() === username.toLowerCase());

  if (username.length < 3) {
    setFieldState(input, "invalid", "Choose at least 3 characters.");
    return false;
  }

  if (shouldBeUnique && exists) {
    setFieldState(input, "invalid", "That username is already taken.");
    return false;
  }

  setFieldState(input, "valid", shouldBeUnique ? "Username is available." : "Username accepted.");
  return true;
}

// تحقق بسيط من صيغة البريد الإلكتروني.
function validateEmail(input) {
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  setFieldState(input, valid ? "valid" : "invalid", valid ? "Email looks good." : "Enter a valid email address.");
  return valid;
}

function validateRequired(input, message) {
  const valid = input.value.trim().length > 0;
  setFieldState(input, valid ? "valid" : "invalid", valid ? "Looks good." : message);
  return valid;
}

// ربط أحداث صفحة تسجيل الدخول والتحقق قبل الانتقال للصفحة الرئيسية.
function initLogin() {
  const form = document.querySelector("#loginForm");
  const username = form.elements.username;
  const password = form.elements.password;

  username.addEventListener("input", () => validateUsername(username, false));
  password.addEventListener("input", () => validatePassword(password));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = validateUsername(username, false) & validatePassword(password);
    if (!valid) return;

    const userExists = getUsers().some((user) => user.username.toLowerCase() === username.value.trim().toLowerCase());
    if (!userExists) {
      setFieldState(username, "invalid", "Create an account before logging in.");
      return;
    }

    setLoading(form.querySelector("button"), true);
    localStorage.setItem("stayrhub-session", JSON.stringify({ username: username.value.trim(), remembered: form.elements.remember.checked }));
    window.setTimeout(() => {
      window.location.href = "index.html";
    }, 850);
  });
}

// ربط أحداث صفحة التسجيل وحفظ الحساب الجديد في التخزين المحلي.
function initRegister() {
  const form = document.querySelector("#registerForm");
  const username = form.elements.username;
  const email = form.elements.email;
  const password = form.elements.password;
  const confirmPassword = form.elements.confirmPassword;

  username.addEventListener("input", () => validateUsername(username, true));
  email.addEventListener("input", () => validateEmail(email));
  password.addEventListener("input", () => validatePassword(password));
  confirmPassword.addEventListener("input", () => validateConfirm(password, confirmPassword));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid =
      validateUsername(username, true) &
      validateEmail(email) &
      validatePassword(password) &
      validateConfirm(password, confirmPassword);

    if (!valid) return;

    setLoading(form.querySelector("button"), true);
    saveUsers([...getUsers(), { username: username.value.trim(), email: email.value.trim() }]);
    window.setTimeout(() => {
      window.location.href = "login.html";
    }, 900);
  });
}

// التأكد من أن تأكيد كلمة المرور مطابق للحقل الأساسي.
function validateConfirm(password, confirmPassword) {
  const matches = confirmPassword.value === password.value && confirmPassword.value.length > 0;
  setFieldState(confirmPassword, matches ? "valid" : "invalid", matches ? "Passwords match." : "Passwords must match.");
  return matches;
}

// تجهيز فلاتر البحث في الصفحة الرئيسية.
function initHome() {
  const searchInput = document.querySelector("#searchInput");
  const typeSelect = document.querySelector("#typeSelect");
  const citySelect = document.querySelector("#citySelect");
  const controls = [searchInput, typeSelect, citySelect];

  controls.forEach((control) => control.addEventListener("input", renderAds));
  renderAds();
}

// عرض الإعلانات المطابقة للنص والمدينة ونوع الخدمة.
function renderAds() {
  const grid = document.querySelector("#adsGrid");
  const query = document.querySelector("#searchInput").value.trim().toLowerCase();
  const type = document.querySelector("#typeSelect").value;
  const city = document.querySelector("#citySelect").value;

  const filtered = getAds().filter((ad) => {
    const searchText = `${ad.owner} ${ad.title} ${ad.description}`.toLowerCase();
    const queryMatch = searchText.includes(query);
    const typeMatch = type === "all" || ad.type === type;
    const cityMatch = city === "all" || ad.city === city;
    return queryMatch && typeMatch && cityMatch;
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">No ads match this search.</div>';
    return;
  }

  grid.innerHTML = filtered
    .map((ad, index) => {
      const countBadge = ad.images.length > 1 ? `<span class="image-count">${ad.images.length} photos</span>` : "";
      return `
        <article class="listing-card" tabindex="0" data-flip-card style="animation-delay: ${index * 80}ms">
          <div class="listing-card-inner">
            <div class="listing-face listing-front">
              <div class="listing-image" style="--image: ${imageStyle(ad.images[0])}">
                ${countBadge}
              </div>
              <div class="listing-summary">
                <span class="account-name">${escapeHtml(ad.owner)}</span>
                <span class="service-pill">${escapeHtml(serviceTypes[ad.type])}</span>
                <strong>${escapeHtml(ad.title)}</strong>
              </div>
            </div>
            <div class="listing-face listing-back">
              <span class="account-name">${escapeHtml(ad.owner)}</span>
              <p>${escapeHtml(ad.description)}</p>
              <a class="primary-btn compact" href="ad.html?id=${encodeURIComponent(ad.id)}">Open Ad</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-flip-card]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      card.classList.toggle("is-flipped");
    });
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      card.classList.toggle("is-flipped");
    });
  });
}

function galleryMarkup(ad) {
  return ad.images
    .map(
      (image, index) => `
        <figure class="gallery-item ${index === 0 ? "featured" : ""}">
          <img src="${escapeHtml(imageSrc(image))}" alt="${escapeHtml(ad.title)} image ${index + 1}" />
        </figure>
      `
    )
    .join("");
}

function otherAdsMarkup(activeId) {
  return getApprovedAds()
    .filter((ad) => ad.id !== activeId)
    .slice(0, 4)
    .map(
      (ad) => `
        <a class="other-ad" href="ad.html?id=${encodeURIComponent(ad.id)}">
          <img src="${escapeHtml(imageSrc(ad.images[0]))}" alt="${escapeHtml(ad.title)}" />
          <span>${escapeHtml(ad.owner)}</span>
          <strong>${escapeHtml(ad.title)}</strong>
          <small>${escapeHtml(serviceTypes[ad.type])} in ${escapeHtml(cities[ad.city])}</small>
        </a>
      `
    )
    .join("");
}

function delegateUrl(name) {
  return `delegate.html?name=${encodeURIComponent(name)}`;
}

function renderAdDetails() {
  const details = document.querySelector("#adDetails");
  const id = new URLSearchParams(window.location.search).get("id");
  const ad = findAd(id);

  if (!ad) {
    details.innerHTML = `
      <section class="detail-page page-enter">
        <div class="empty-state">
          Ad not found.
          <a class="text-link" href="index.html">Back to home</a>
        </div>
      </section>
    `;
    return;
  }

  const views = registerView(ad);
  details.innerHTML = `
    <section class="detail-page page-enter">
      <a class="ghost-link" href="index.html">Back to home</a>
      <article class="ad-detail-layout">
        <div class="detail-main glass">
          <header class="ad-owner-header">
            <div>
              <div class="owner-line">
                <h1>${escapeHtml(ad.owner)}</h1>
                <a class="delegate-chip" href="${delegateUrl(ad.delegate)}">${escapeHtml(ad.delegate)}</a>
              </div>
              <p>${escapeHtml(ad.lastSeen)}</p>
            </div>
          </header>
          <div class="detail-gallery">
            ${galleryMarkup(ad)}
          </div>
          <div class="detail-copy">
            <span class="service-pill">${escapeHtml(serviceTypes[ad.type])} in ${escapeHtml(cities[ad.city])}</span>
            <h2>${escapeHtml(ad.title)}</h2>
            <p>${escapeHtml(ad.description)}</p>
          </div>
          <button class="phone-reveal" type="button" data-phone="${escapeHtml(ad.phone)}" aria-label="Reveal phone number">
            <span>Phone</span>
            <strong>${escapeHtml(phonePreview(ad.phone))}</strong>
          </button>
          <div class="views-row" aria-label="${views} views">
            <span class="eye-icon" aria-hidden="true"></span>
            <strong>${views}</strong>
            <span>views</span>
          </div>
        </div>
      </article>
      <section class="other-ads-section">
        <div class="section-heading">
          <p class="eyebrow">More options</p>
          <h2>Other ads</h2>
        </div>
        <div class="other-ads-grid">
          ${otherAdsMarkup(ad.id)}
        </div>
      </section>
    </section>
  `;

  const phoneButton = details.querySelector("[data-phone]");
  phoneButton.addEventListener("click", () => {
    phoneButton.classList.add("revealed");
    phoneButton.querySelector("strong").textContent = phoneButton.dataset.phone;
  });
}

function renderDelegatePage() {
  const page = document.querySelector("#delegatePage");
  const name = new URLSearchParams(window.location.search).get("name");
  const ads = getAds();
  const matchedAds = name ? ads.filter((ad) => ad.delegate.toLowerCase() === name.toLowerCase()) : ads;
  const delegates = [...new Map(matchedAds.map((ad) => [ad.delegate.toLowerCase(), ad])).values()];

  if (!delegates.length) {
    page.innerHTML = `
      <section class="profile-page page-enter">
        <div class="empty-state">
          Delegate not found.
          <a class="text-link" href="index.html">Back to home</a>
        </div>
      </section>
    `;
    return;
  }

  page.innerHTML = `
    <section class="delegate-page page-enter">
      <div class="section-heading">
        <p class="eyebrow">Public delegate profiles</p>
        <h1>${name ? escapeHtml(delegates[0].delegate) : "Delegates"}</h1>
      </div>
      <div class="delegate-grid">
        ${delegates
          .map((delegateAd) => {
            const delegateAds = ads.filter((ad) => ad.delegate.toLowerCase() === delegateAd.delegate.toLowerCase());
            return `
              <article class="delegate-card glass">
                <img class="brand-mark large" src="ozVVL.jpg" alt="StayrHub logo" />
                <div>
                  <span class="delegate-chip">${escapeHtml(delegateAd.delegate)}</span>
                  <h2>${escapeHtml(delegateAd.delegate)}</h2>
                  <p>Public delegate profile for StayrHub service bookings.</p>
                </div>
                <div class="delegate-stats">
                  <span>${delegateAds.length} ads</span>
                  <span>${escapeHtml(cities[delegateAd.city])}</span>
                </div>
                <div class="other-ads-grid compact-list">
                  ${delegateAds
                    .slice(0, 3)
                    .map(
                      (ad) => `
                        <a class="other-ad" href="ad.html?id=${encodeURIComponent(ad.id)}">
                          <strong>${escapeHtml(ad.title)}</strong>
                          <small>${escapeHtml(serviceTypes[ad.type])}</small>
                        </a>
                      `
                    )
                    .join("")}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderAdminPage() {
  const page = document.querySelector("#adminPage");
  const approvedAds = getApprovedAds();
  const groupedByAdmin = approvedAds.reduce((groups, ad) => {
    const adminName = ad.approvedBy;
    groups[adminName] = groups[adminName] || [];
    groups[adminName].push(ad);
    return groups;
  }, {});

  page.innerHTML = `
    <section class="admin-page page-enter">
      <div class="section-heading">
        <p class="eyebrow">Admin dashboard</p>
        <h1>Approved ads</h1>
      </div>
      <div class="admin-summary glass">
        <span>${approvedAds.length} approved ads</span>
        <span>${Object.keys(groupedByAdmin).length} admins</span>
      </div>
      <div class="admin-groups">
        ${Object.entries(groupedByAdmin)
          .map(
            ([adminName, ads]) => `
              <section class="admin-group glass">
                <header>
                  <div>
                    <span class="service-pill">Hosted by ${escapeHtml(adminName)}</span>
                    <h2>${escapeHtml(adminName)}</h2>
                  </div>
                  <strong>${ads.length} ads</strong>
                </header>
                <div class="admin-ad-grid">
                  ${ads
                    .map(
                      (ad) => `
                        <a class="admin-ad-card" href="ad.html?id=${encodeURIComponent(ad.id)}">
                          <img src="${escapeHtml(imageSrc(ad.images[0]))}" alt="${escapeHtml(ad.title)}" />
                          <div>
                            <span>${escapeHtml(ad.owner)}</span>
                            <strong>${escapeHtml(ad.title)}</strong>
                            <small>Approved by ${escapeHtml(ad.approvedBy)} · Hosted by ${escapeHtml(ad.hostedBy)}</small>
                          </div>
                        </a>
                      `
                    )
                    .join("")}
                </div>
              </section>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

// تجهيز صفحة إنشاء الإعلان وحفظ الإعلان الجديد محليا.
function initCreateAd() {
  const form = document.querySelector("#createAdForm");
  const session = getSession();

  if (!session?.username) {
    form.replaceWith(document.createRange().createContextualFragment(`
      <section class="auth-required glass">
        <p class="eyebrow">Account required</p>
        <h2>Login before creating an ad.</h2>
        <p>Only registered accounts can publish StayrHub ads.</p>
        <div class="detail-actions">
          <a class="primary-btn compact" href="login.html">Login</a>
          <a class="ghost-button" href="register.html">Create Account</a>
        </div>
      </section>
    `));
    return;
  }

  const owner = form.elements.owner;
  const delegate = form.elements.delegate;
  const title = form.elements.title;
  const type = form.elements.type;
  const city = form.elements.city;
  const description = form.elements.description;
  const phone = form.elements.phone;
  const images = form.elements.images;
  owner.value = session.username;
  owner.readOnly = true;

  [owner, delegate, title, type, city, description, phone].forEach((input) => {
    input.addEventListener("input", () => validateRequired(input, "This field is required."));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid =
      validateRequired(owner, "Enter the account name.") &
      validateRequired(delegate, "Enter the chosen delegate.") &
      validateRequired(title, "Enter an ad title.") &
      validateRequired(type, "Choose a service type.") &
      validateRequired(city, "Choose a city.") &
      validateRequired(description, "Enter an ad description.") &
      validateRequired(phone, "Enter a phone number.");

    if (!valid) return;

    setLoading(form.querySelector("button"), true);
    const imageList = images.value
      .split(/\n|,/)
      .map((value) => value.trim())
      .filter(Boolean);

    const newAd = {
      id: `custom-${Date.now()}`,
      owner: owner.value.trim(),
      delegate: delegate.value.trim(),
      lastSeen: "Online just now",
      title: title.value.trim(),
      type: type.value,
      city: city.value,
      phone: phone.value.trim(),
      viewsBase: 0,
      approved: true,
      approvedBy: "Admin Lina",
      hostedBy: "Admin Lina",
      description: description.value.trim(),
      images: imageList.length ? imageList : ["ozVVL.jpg"]
    };

    saveCreatedAd(newAd);
    window.setTimeout(() => {
      window.location.href = `ad.html?id=${encodeURIComponent(newAd.id)}`;
    }, 650);
  });
}

// إنشاء الجزيئات المتحركة بأحجام وسرعات عشوائية لأداء خفيف وشكل طبيعي.
function createParticles() {
  const fragment = document.createDocumentFragment();
  const count = window.matchMedia("(max-width: 600px)").matches ? 22 : 42;

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--size", `${Math.random() * 8 + 4}px`);
    particle.style.setProperty("--opacity", `${Math.random() * 0.45 + 0.18}`);
    particle.style.setProperty("--duration", `${Math.random() * 7 + 8}s`);
    particle.style.setProperty("--delay", `${Math.random() * -12}s`);
    particle.style.setProperty("--sway", `${Math.random() * 90 - 45}px`);
    fragment.append(particle);
  }

  particleField.replaceChildren(fragment);
}

// تحويل حركة الماوس إلى متغيرات CSS لتحريك الجزيئات بنعومة.
function initMouseMotion() {
  window.addEventListener("mousemove", (event) => {
    const x = event.clientX - window.innerWidth / 2;
    const y = event.clientY - window.innerHeight / 2;
    document.documentElement.style.setProperty("--mouse-x", `${x}px`);
    document.documentElement.style.setProperty("--mouse-y", `${y}px`);
  });
}

function initPage() {
  setActiveLink();
  if (currentPage === "home") initHome();
  if (currentPage === "login") initLogin();
  if (currentPage === "register") initRegister();
  if (currentPage === "create") initCreateAd();
  if (currentPage === "ad") renderAdDetails();
  if (currentPage === "delegate") renderDelegatePage();
  if (currentPage === "admin") renderAdminPage();
}

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
});

window.addEventListener("resize", createParticles);

// نقطة تشغيل التطبيق.
initTheme();
createParticles();
initMouseMotion();
initPage();
