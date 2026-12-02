// R3: Create catalogue cards from data and search by name or category.
const catalogue = document.querySelector("#catalogue");
const catalogueSearch = document.querySelector("#catalogue-search");
const catalogueCategory = document.querySelector("#catalogue-category");
const catalogueSort = document.querySelector("#catalogue-sort");
const catalogueReset = document.querySelector("#catalogue-reset");
let instruments = [];
const catalogueStatus = document.querySelector("#catalogue-status");

function createTextElement(tag, classes, text) {
    const element = document.createElement(tag);
    element.className = classes;
    element.textContent = text;
    return element;
}

function createCardLink(label, url) {
    const link = createTextElement("a", "card-link text-yellow-900 underline text-xs font-semibold", label);
    link.href = url;
    return link;
}

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card bg-white border border-neutral-200 rounded hover:shadow-xl transition";

    const photo = document.createElement("img");
    photo.className = "product-photo";
    photo.src = product.image;
    photo.alt = product.name;
    photo.width = 600;
    photo.height = 600;

    const info = document.createElement("div");
    info.className = "flex-1";
    const category = createTextElement("p", "text-xs font-bold text-yellow-900 uppercase mb-2", product.category);
    const title = createTextElement("h2", "text-xl font-bold leading-tight mb-3", product.name);
    const description = createTextElement("p", "text-sm text-neutral-600 mb-4", product.description);

    const details = document.createElement("ul");
    details.className = "list-disc pl-5 text-xs leading-relaxed";
    for (const detail of product.details) {
        const entry = document.createElement("li");
        entry.textContent = detail;
        details.append(entry);
    }
    info.append(category, title, description, details);

    const actions = document.createElement("div");
    actions.className = "product-actions";
    actions.append(createTextElement("p", "text-xl font-bold mb-2", product.price + " KZT"));
    if (product.guide) {
        actions.append(createCardLink("Learn to play", product.guide));
    }
    actions.append(createCardLink("Book a consultation", "about.html#product-enquiry"));
    card.append(photo, info, actions);
    return card;
}

function renderProducts(products) {
    catalogue.textContent = "";
    for (const product of products) {
        catalogue.append(createProductCard(product));
    }

    if (products.length === 0) {
        catalogueStatus.textContent = "No products found.";
    } else if (products.length === 1) {
        catalogueStatus.textContent = "1 product found.";
    } else {
        catalogueStatus.textContent = products.length + " products found.";
    }
}

function filterProducts() {
    const query = catalogueSearch.value.trim().toLowerCase();
    const category = catalogueCategory.value;
    const matches = instruments.filter((product) => {
        const matchesCategory = category === "" || product.category === category;
        const matchesSearch = product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    sortProducts(matches);
    renderProducts(matches);
}

// Sort: order the filtered results by price or name in either direction.
function sortProducts(products) {
    const order = catalogueSort.value;

    if (order === "price-asc") {
        products.sort((first, second) => first.price - second.price);
    } else if (order === "price-desc") {
        products.sort((first, second) => second.price - first.price);
    } else if (order === "name-asc") {
        products.sort(compareNames);
    } else if (order === "name-desc") {
        products.sort((first, second) => compareNames(second, first));
    }
}

function compareNames(first, second) {
    if (first.name < second.name) {
        return -1;
    }
    if (first.name > second.name) {
        return 1;
    }
    return 0;
}

function addCategoryOptions() {
    const categories = [];
    for (const product of instruments) {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    }

    categories.sort();
    for (const category of categories) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        catalogueCategory.append(option);
    }
}

function resetFilters() {
    catalogueSearch.value = "";
    catalogueCategory.value = "";
    catalogueSort.value = "";
    filterProducts();
}

async function loadProducts() {
    instruments = fallbackInstruments;

    if (window.location.protocol !== "file:") {
        catalogueStatus.textContent = "Loading products…";
        try {
            const response = await fetch("data/items.json");
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            const products = await response.json();
            if (Array.isArray(products) && products.length > 0) {
                instruments = products;
            }
        } catch (error) {
            instruments = fallbackInstruments;
        }
    }

    addCategoryOptions();
    filterProducts();
    catalogueSearch.disabled = false;
    catalogueCategory.disabled = false;
    catalogueSort.disabled = false;
    catalogueReset.disabled = false;
}

catalogueSearch.addEventListener("input", filterProducts);
catalogueCategory.addEventListener("change", filterProducts);
catalogueSort.addEventListener("change", filterProducts);
catalogueReset.addEventListener("click", resetFilters);
loadProducts();
