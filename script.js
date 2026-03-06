// ==================== COMPONENT DATABASE ====================
const allComponents = [
    { 
        id:1, 
        name:"Vibrant Gradient Button", 
        category:"buttons",
        html:`<!-- Line 1: Main button container -->\n<button class="uv-gradient-btn">\n    <!-- Line 2: Button text -->\n    Get Started Free\n</button>`,
        css:`/* Line 1: Base button styles */\n.uv-gradient-btn {\n    padding: 16px 40px;\n    background: linear-gradient(90deg, #7c3aed, #ec4899);\n    color: #ffffff;\n    border-radius: 9999px;\n    font-weight: 600;\n    font-size: 1.1rem;\n    border: none;\n    cursor: pointer;\n    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.uv-gradient-btn:hover {\n    transform: translateY(-4px) scale(1.03);\n    box-shadow: 0 25px 50px -12px rgb(124 58 237 / 0.5);\n}`
    },

    { 
        id:2, 
        name:"Neon Glow Button", 
        category:"buttons",
        html:`<!-- Line 1: Neon button -->\n<button class="uv-neon-btn">\n    <!-- Line 2: Label -->\n    Launch Project\n</button>`,
        css:`/* Line 1: Neon base */\n.uv-neon-btn {\n    padding: 14px 36px;\n    background: #111827;\n    color: #22d3ee;\n    border-radius: 9999px;\n    font-weight: 700;\n    border: 2px solid #22d3ee;\n    text-shadow: 0 0 15px #22d3ee;\n    cursor: pointer;\n    transition: all 0.3s ease;\n}\n.uv-neon-btn:hover {\n    background: #22d3ee;\n    color: #111827;\n    box-shadow: 0 0 40px #22d3ee;\n}`
    },

    { 
        id:3, 
        name:"Glassmorphic Button", 
        category:"buttons",
        html:`<!-- Line 1: Glass button -->\n<button class="uv-glass-btn">\n    <!-- Line 2: Text -->\n    Try Demo\n</button>`,
        css:`/* Line 1: Glass effect */\n.uv-glass-btn {\n    padding: 16px 38px;\n    background: rgba(255,255,255,0.15);\n    backdrop-filter: blur(16px);\n    border: 1px solid rgba(255,255,255,0.3);\n    color: white;\n    border-radius: 9999px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: all 0.4s ease;\n}\n.uv-glass-btn:hover {\n    background: rgba(255,255,255,0.25);\n    transform: scale(1.05);\n}`
    },

    { 
        id:4, 
        name:"3D Press Button", 
        category:"buttons",
        html:`<!-- Line 1: 3D button -->\n<button class="uv-3d-btn">\n    <!-- Line 2: Label -->\n    Save Changes\n</button>`,
        css:`/* Line 1: 3D button */\n.uv-3d-btn {\n    padding: 18px 42px;\n    background: #4f46e5;\n    color: white;\n    border-radius: 12px;\n    font-weight: 700;\n    box-shadow: 0 10px 0 #3730a3;\n    transition: all 0.1s ease;\n    cursor: pointer;\n}\n.uv-3d-btn:active {\n    transform: translateY(8px);\n    box-shadow: 0 2px 0 #3730a3;\n}`
    },

    { 
        id:13, 
        name:"Ghost Minimal Button", 
        category:"buttons",
        html:`<!-- Line 1: Ghost button -->\n<button class="uv-ghost-btn">\n    <!-- Line 2: Text -->\n    Learn More\n</button>`,
        css:`/* Line 1: Ghost button base */\n.uv-ghost-btn {\n    padding: 14px 32px;\n    background: transparent;\n    border: 2px solid #7c3aed;\n    color: #7c3aed;\n    border-radius: 9999px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: all 0.3s ease;\n}\n.uv-ghost-btn:hover {\n    background: #7c3aed;\n    color: white;\n    transform: translateY(-2px);\n}`
    },

    { 
        id:5, 
        name:"Modern Profile Card", 
        category:"cards",
        html:`<!-- Line 1: Profile card wrapper -->\n<div class="uv-profile-card">\n    <!-- Line 2: Cover image -->\n    <div class="h-28 bg-gradient-to-r from-violet-400 to-fuchsia-500"></div>\n    <!-- Line 3: Avatar -->\n    <img src="https://picsum.photos/id/64/96/96" class="avatar -mt-12 ml-8" alt="avatar">\n    <!-- Line 4: Content -->\n    <div class="px-8 pb-8">\n        <h3 class="font-semibold text-2xl">Alex Rivera</h3>\n        <p class="text-zinc-500">Product Designer</p>\n    </div>\n</div>`,
        css:`/* Profile card base styles (dark mode supported) */`
    },

    { 
        id:6, 
        name:"E-commerce Product Card", 
        category:"cards",
        html:`<!-- Line 1: Product card -->\n<div class="uv-product-card">\n    <!-- Line 2: Image placeholder -->\n    <div class="h-56 bg-zinc-100 flex items-center justify-center text-8xl">👟</div>\n    <!-- Line 3: Details -->\n    <div class="p-6">\n        <h4 class="font-semibold">Air Max Ultra</h4>\n        <p class="text-emerald-600 font-bold mt-1">$129</p>\n    </div>\n</div>`,
        css:`/* Hover lift effect defined globally */`
    },

    { 
        id:14, 
        name:"Testimonial Card", 
        category:"cards",
        html:`<!-- Line 1: Testimonial card -->\n<div class="uv-testimonial-card">\n    <!-- Line 2: Quote -->\n    <p class="quote text-lg mb-4">"This is the best UI kit I've used!"</p>\n    <!-- Line 3: Author -->\n    <div class="flex items-center gap-3">\n        <img src="https://picsum.photos/id/237/48/48" class="rounded-full" alt="author">\n        <div>\n            <p class="font-semibold">Sarah Chen</p>\n            <p class="text-sm text-zinc-500">Frontend Engineer</p>\n        </div>\n    </div>\n</div>`,
        css:`/* Testimonial card styles */\n.uv-testimonial-card {\n    background: white;\n    border-radius: 16px;\n    padding: 28px;\n    box-shadow: 0 10px 30px -8px rgba(0,0,0,0.1);\n    border: 1px solid #e5e7eb;\n}\n.uv-testimonial-card .quote {\n    font-style: italic;\n    color: #4b5563;\n}`
    },

    { 
        id:7, 
        name:"Floating Label Input", 
        category:"forms",
        html:`<!-- Line 1: Floating wrapper -->\n<div class="uv-floating-input">\n    <!-- Line 2: Input -->\n    <input type="text" id="name" placeholder=" " required>\n    <!-- Line 3: Label -->\n    <label for="name">Full Name</label>\n</div>`,
        css:`/* Floating label input styles */\n.uv-floating-input {\n    position: relative;\n    width: 100%;\n}\n.uv-floating-input input {\n    width: 100%;\n    padding: 16px 20px 8px 20px;\n    border: 2px solid #e5e7eb;\n    border-radius: 16px;\n    font-size: 1rem;\n    transition: all 0.3s ease;\n    outline: none;\n}\n.uv-floating-input input:focus {\n    border-color: #7c3aed;\n    box-shadow: 0 0 0 4px rgba(124,58,237,0.15);\n}\n.uv-floating-input label {\n    position: absolute;\n    left: 20px;\n    top: 18px;\n    font-size: 1rem;\n    color: #6b7280;\n    transition: all 0.3s ease;\n    pointer-events: none;\n}\n.uv-floating-input input:focus + label,\n.uv-floating-input input:not(:placeholder-shown) + label {\n    top: 6px;\n    font-size: 0.75rem;\n    color: #7c3aed;\n}`
    },

    { 
        id:15, 
        name:"Search Input with Icon", 
        category:"forms",
        html:`<!-- Line 1: Search wrapper -->\n<div class="uv-search-input-wrapper relative">\n    <!-- Line 2: Search icon -->\n    <i class="fa-solid fa-search uv-search-icon absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400"></i>\n    <!-- Line 3: Input -->\n    <input class="uv-search-input" type="text" placeholder="Search anything...">\n</div>`,
        css:`/* Search input styles */\n.uv-search-input-wrapper { position: relative; }\n.uv-search-input {\n    width: 100%;\n    padding: 14px 14px 14px 48px;\n    border: 2px solid #e5e7eb;\n    border-radius: 9999px;\n    font-size: 1rem;\n    transition: all 0.3s;\n}\n.uv-search-input:focus {\n    border-color: #7c3aed;\n    box-shadow: 0 0 0 4px rgba(124,58,237,0.15);\n}\n.uv-search-icon {\n    position: absolute;\n    left: 18px;\n    top: 50%;\n    transform: translateY(-50%);\n    color: #9ca3af;\n}`
    },

    { 
        id:8, 
        name:"Beautiful Toggle Switch", 
        category:"toggles",
        html:`<!-- Line 1: Toggle label wrapper -->\n<label class="uv-switch-label">\n    <!-- Line 2: Hidden checkbox -->\n    <input type="checkbox" class="uv-switch-input" checked>\n    <!-- Line 3: Visible slider -->\n    <span class="uv-switch-slider"></span>\n    <!-- Line 4: Label text -->\n    <span class="font-medium">Enable notifications</span>\n</label>`,
        css:`/* Toggle switch styles */\n.uv-switch-label { display: inline-flex; align-items: center; cursor: pointer; gap: 12px; }\n.uv-switch-input { position: absolute; opacity: 0; width: 0; height: 0; }\n.uv-switch-slider {\n    position: relative;\n    width: 58px;\n    height: 32px;\n    background: #e5e7eb;\n    border-radius: 9999px;\n    transition: 0.4s;\n}\n.uv-switch-slider:before {\n    position: absolute;\n    content: "";\n    height: 26px;\n    width: 26px;\n    left: 3px;\n    top: 3px;\n    background: white;\n    border-radius: 50%;\n    transition: 0.4s;\n    box-shadow: 0 3px 8px rgba(0,0,0,0.15);\n}\n.uv-switch-input:checked + .uv-switch-slider { background: #22c55e; }\n.uv-switch-input:checked + .uv-switch-slider:before { transform: translateX(26px); }`
    },

    { 
        id:9, 
        name:"Rainbow Spinner Loader", 
        category:"loaders",
        html:`<!-- Line 1: Spinner element -->\n<div class="uv-rainbow-spinner"></div>`,
        css:`/* Rainbow spinner */\n.uv-rainbow-spinner {\n    width: 56px;\n    height: 56px;\n    border: 6px solid transparent;\n    border-top-color: #7c3aed;\n    border-right-color: #ec4899;\n    border-bottom-color: #eab308;\n    border-left-color: #22c55e;\n    border-radius: 50%;\n    animation: rainbow-spin 1.2s linear infinite;\n}\n@keyframes rainbow-spin {\n    0% { transform: rotate(0deg); }\n    100% { transform: rotate(360deg); }\n}`
    },

    { 
        id:16, 
        name:"Pulse Loader", 
        category:"loaders",
        html:`<!-- Line 1: Pulse loader -->\n<div class="uv-pulse-loader mx-auto"></div>`,
        css:`/* Pulse animation loader */\n.uv-pulse-loader {\n    width: 64px;\n    height: 64px;\n    background: #7c3aed;\n    border-radius: 50%;\n    animation: pulse 1.5s infinite ease-in-out;\n}\n@keyframes pulse {\n    0%, 100% { transform: scale(1); opacity: 0.6; }\n    50% { transform: scale(1.2); opacity: 1; }\n}`
    },

    { 
        id:10, 
        name:"Animated Progress Bar", 
        category:"progress",
        html:`<!-- Line 1: Progress container -->\n<div class="uv-progress-container">\n    <!-- Line 2: Progress fill (68% example) -->\n    <div class="uv-progress-bar"></div>\n</div>`,
        css:`/* Progress bar container */\n.uv-progress-container {\n    width: 100%;\n    height: 12px;\n    background: #e5e7eb;\n    border-radius: 9999px;\n    overflow: hidden;\n}\n.uv-progress-bar {\n    height: 100%;\n    background: linear-gradient(to right, #7c3aed, #ec4899);\n    width: 68%;\n    transition: width 1.5s ease;\n    border-radius: 9999px;\n}`
    },

    { 
        id:11, 
        name:"Notification Badge", 
        category:"badges",
        html:`<!-- Line 1: Badge -->\n<div class="uv-badge">\n    <i class="fa-solid fa-bell"></i>\n    12 new\n</div>`,
        css:`/* Badge styles */\n.uv-badge {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    background: #f3e8ff;\n    color: #7c3aed;\n    padding: 6px 16px;\n    border-radius: 9999px;\n    font-size: 0.875rem;\n    font-weight: 600;\n}`
    },

    { 
        id:12, 
        name:"Success Alert", 
        category:"alerts",
        html:`<!-- Line 1: Success alert -->\n<div class="uv-alert">\n    <i class="fa-solid fa-circle-check text-2xl"></i>\n    <div>\n        <strong>Success!</strong> Your profile has been updated.\n    </div>\n</div>`,
        css:`/* Success alert styles */\n.uv-alert {\n    background: #f0fdf4;\n    border: 1px solid #86efac;\n    color: #166534;\n    padding: 16px 24px;\n    border-radius: 16px;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n}`
    },

    { 
        id:17, 
        name:"Error Alert", 
        category:"alerts",
        html:`<!-- Line 1: Error alert -->\n<div class="uv-error-alert">\n    <i class="fa-solid fa-circle-exclamation text-2xl"></i>\n    <div>\n        <strong>Error!</strong> Something went wrong.\n    </div>\n</div>`,
        css:`/* Error alert styles */\n.uv-error-alert {\n    background: #fef2f2;\n    border: 1px solid #fca5a5;\n    color: #991b1b;\n    padding: 16px 24px;\n    border-radius: 16px;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n}`
    }
    // ... you can continue adding more objects here
];

// State
let currentFilter = "all";
let currentModalComponent = null;

// Render categories for both desktop bar and mobile menu
function renderCategories() {
    const cats = ["all", ...new Set(allComponents.map(c => c.category))];
    let html = '';

    cats.slice(1).forEach(cat => {
        const isActive = currentFilter === cat;
        const baseClasses = "px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded-full transition-all whitespace-nowrap flex-shrink-0";
        const activeClasses = isActive ? 'bg-violet-600 text-white shadow-md' : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700';

        html += `
            <button 
                onclick="filterCategory('${cat}'); closeMobileMenu()" 
                class="${baseClasses} ${activeClasses}">
                ${cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
        `;
    });

    document.getElementById("desktop-categories").innerHTML = html;
    document.getElementById("menu-categories").innerHTML = html;
}

// Mobile menu controls
function openMobileMenu() {
    document.getElementById("mobile-menu").classList.add("open");
    document.getElementById("menu-overlay").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
    document.getElementById("mobile-menu").classList.remove("open");
    document.getElementById("menu-overlay").classList.add("hidden");
    document.body.style.overflow = "";
}

// Render components grid
function renderGrid(filtered) {
    const grid = document.getElementById("components-grid");
    grid.innerHTML = "";

    filtered.forEach(comp => {
        const card = document.createElement("div");
        card.className = `bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-3xl overflow-hidden group hover:border-violet-300 transition-all duration-300`;
        card.innerHTML = `
            <div class="h-64 bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center p-10 border-b border-zinc-100 dark:border-zinc-700">
                ${comp.html.replace(/&lt;/g, '<').replace(/&gt;/g, '>')}
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start">
                    <div>
                        <h3 class="font-semibold text-xl">${comp.name}</h3>
                        <span class="inline-block mt-2 text-xs font-mono uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">${comp.category}</span>
                    </div>
                    <button onclick="toggleLike(this)" class="text-2xl text-zinc-300 hover:text-red-500 transition-colors">❤️</button>
                </div>
                <div class="grid grid-cols-2 gap-4 mt-6">
                    <button onclick="openModal(${comp.id}); event.stopImmediatePropagation()" 
                            class="py-3.5 bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 hover:border-violet-400 rounded-2xl font-medium text-sm transition-colors">
                        View + Code
                    </button>
                    <button onclick="quickCopyHTML(${comp.id}); event.stopImmediatePropagation()" 
                            class="py-3.5 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-medium text-sm transition-colors">
                        Copy HTML
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterCategory(cat) {
    currentFilter = cat;
    renderCategories();
    applyFilters();
}

function applyFilters() {
    let filtered = allComponents;
    if (currentFilter !== "all") {
        filtered = filtered.filter(c => c.category === currentFilter);
    }
    const term = document.getElementById("search-input")?.value?.toLowerCase()?.trim() || "";
    if (term) {
        filtered = filtered.filter(c => c.name.toLowerCase().includes(term));
    }
    renderGrid(filtered);
}

function handleSearch() {
    applyFilters();
}

function quickCopyHTML(id) {
    const comp = allComponents.find(c => c.id === id);
    if (!comp) return;
    navigator.clipboard.writeText(comp.html.replace(/&lt;/g,'<').replace(/&gt;/g,'>'));
    showToast("HTML copied!");
}

function openModal(id) {
    currentModalComponent = allComponents.find(c => c.id === id);
    if (!currentModalComponent) return;

    document.getElementById("modal-name").textContent = currentModalComponent.name;
    document.getElementById("modal-cat").textContent = currentModalComponent.category.toUpperCase();

    document.getElementById("live-preview").innerHTML = currentModalComponent.html.replace(/&lt;/g,'<').replace(/&gt;/g,'>');
    document.getElementById("html-code").innerHTML = currentModalComponent.html;
    document.getElementById("css-code").innerHTML = currentModalComponent.css;

    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("modal").classList.add("flex");
    switchTab(0);
}

function closeModal() {
    document.getElementById("modal").classList.add("hidden");
    document.getElementById("modal").classList.remove("flex");
}

function switchTab(tabIndex) {
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("hidden"));
    document.getElementById(["preview-panel","html-panel","css-panel"][tabIndex]).classList.remove("hidden");

    document.querySelectorAll(".tab-btn").forEach((btn, i) => {
        btn.classList.toggle("active", i === tabIndex);
        btn.classList.toggle("border-b-2", i === tabIndex);
        btn.classList.toggle("border-violet-600", i === tabIndex);
        btn.classList.toggle("text-violet-600", i === tabIndex);
    });
}

function copyCode(type) {
    if (!currentModalComponent) return;
    let text = type === "html" ? currentModalComponent.html.replace(/&lt;/g,'<').replace(/&gt;/g,'>') : currentModalComponent.css;
    navigator.clipboard.writeText(text);
    showToast(`${type.toUpperCase()} copied!`);
}

function copyAllCode() {
    if (!currentModalComponent) return;
    const allCode = `<!-- HTML -->\n${currentModalComponent.html.replace(/&lt;/g,'<').replace(/&gt;/g,'>')}\n\n/* CSS */\n${currentModalComponent.css}`;
    navigator.clipboard.writeText(allCode);

    // Button feedback
    const btn = document.querySelector('#modal button[onclick="copyAllCode()"]');
    if (btn) {
        const original = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check mr-2"></i>Copied!';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = original;
            btn.disabled = false;
        }, 2000);
    }

    showToast("Full component code copied!");
}

function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toast-message").textContent = message;
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 2800);
}

function toggleDarkMode() {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.theme = isDark ? "dark" : "light";
    document.getElementById("theme-icon").className = isDark ? "fa-solid fa-sun text-xl" : "fa-solid fa-moon text-xl";
}

function toggleLike(el) {
    el.style.transform = "scale(1.4)";
    setTimeout(() => el.style.transform = "scale(1)", 180);
}

// ==================== INIT ====================
function init() {
    // Dark mode from preference
    if (localStorage.theme === "dark" || 
        (!('theme' in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        document.documentElement.classList.add("dark");
        document.getElementById("theme-icon").className = "fa-solid fa-sun text-xl";
    }

    renderCategories();
    renderGrid(allComponents);

    // Hamburger events
    document.getElementById("hamburger-btn")?.addEventListener("click", openMobileMenu);
    document.getElementById("close-menu")?.addEventListener("click", closeMobileMenu);
    document.getElementById("menu-overlay")?.addEventListener("click", closeMobileMenu);

    document.getElementById("modal")?.addEventListener("click", e => {
        if (e.target.id === "modal") closeModal();
    });

    console.log("%cElementVerse ready!", "color:#7c3aed; font-weight:bold");
}

window.onload = init;