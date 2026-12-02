// R1: Toggle mobile navigation and close it when a link is selected.
const burger = document.querySelector("#burger");
const siteNav = document.querySelector("#site-nav");

function showNavigation(isOpen) {
    siteNav.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", isOpen);
    if (isOpen) {
        burger.textContent = "×";
    } else {
        burger.textContent = "☰";
    }
}

function toggleMenu() {
    showNavigation(!siteNav.classList.contains("open"));
}

burger.addEventListener("click", toggleMenu);

for (const link of siteNav.querySelectorAll("a")) {
    link.addEventListener("click", () => showNavigation(false));
}

// R2: Apply the saved theme and remember the visitor's choice.
const themeButton = document.querySelector("#theme-button");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    themeButton.setAttribute("aria-pressed", isDark);
    if (isDark) {
        themeButton.textContent = "Light theme";
    } else {
        themeButton.textContent = "Dark theme";
    }
}

try {
    applyTheme(localStorage.getItem("tempo-theme"));
} catch (error) {
    applyTheme("light");
}

function saveTheme() {
    let theme = "dark";
    if (document.body.classList.contains("dark-theme")) {
        theme = "light";
    }
    applyTheme(theme);
    try {
        localStorage.setItem("tempo-theme", theme);
    } catch (error) {
        return;
    }
}

themeButton.addEventListener("click", saveTheme);
