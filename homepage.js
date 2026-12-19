
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // Select HTML elements
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");
    const currentYear = document.querySelector("#current-year");

    // Update copyright year automatically
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Stop if mobile menu elements are missing
    if (!menuToggle || !navigation) {
        console.warn("Navigation menu elements were not found.");
        return;
    }

    const mobileScreen = window.matchMedia("(max-width: 720px)");

    // Open mobile menu
    function openMenu() {
        navigation.classList.add("is-open");
        document.body.classList.add("menu-open");
        menuToggle.setAttribute("aria-expanded", "true");
    }

    // Close mobile menu
    function closeMenu() {
        navigation.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    // Toggle menu on button click
    menuToggle.addEventListener("click", () => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when a navigation link is clicked
    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (
            isOpen &&
            !menuToggle.contains(event.target) &&
            !navigation.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Reset mobile menu when switching to desktop
    mobileScreen.addEventListener("change", (event) => {
        if (!event.matches) {
            closeMenu();
        }
    });

});
