/*==================================================

            Parshop 2026
                SCRIPT.JS
                 PART - 1

===================================================*/

"use strict";

/*==================================================

            DOM READY

===================================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("%cParshop Loaded Successfully",
        "color:green;font-size:16px;font-weight:bold;");

    initializeApp();

});

/*==================================================

            INITIALIZE APP

===================================================*/

function initializeApp() {

    navbarShadow();

    backToTop();

    searchHandler();

    dropdownHandler();

    loadSavedLanguage();

    heroSlider();

    cartSystem();

    darkMode();

    liveSearch();

    scrollReveal();

    keyboardShortcuts();

    mobileMenu();

    lazyImages();

    pageLoader();

    wishlistSystem();

}

/*==================================================

            NAVBAR SHADOW

===================================================*/

function navbarShadow() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 15) {

            navbar.style.boxShadow =
                "0 5px 15px rgba(0,0,0,.25)";

        }

        else {

            navbar.style.boxShadow = "none";

        }

    });

}

/*==================================================

            BACK TO TOP

===================================================*/

function backToTop() {

    const button = document.querySelector(".back-to-top");

    if (!button) return;

    button.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*==================================================

            HELPER FUNCTIONS

===================================================*/

function $(selector) {

    return document.querySelector(selector);

}

function $$(selector) {

    return document.querySelectorAll(selector);

}

function addClass(element, className) {

    if (element) {

        element.classList.add(className);

    }

}

function removeClass(element, className) {

    if (element) {

        element.classList.remove(className);

    }

}

function toggleClass(element, className) {

    if (element) {

        element.classList.toggle(className);

    }

}

/*==================================================

            WINDOW EVENTS

===================================================*/

window.addEventListener("load", () => {

    console.log("All resources loaded.");

});

window.addEventListener("resize", () => {

    console.log("Window Width :", window.innerWidth);

});

/*==================================================

        SEARCH + DROPDOWNS
            PART - 2

===================================================*/

/*==================================================

        UPDATE INITIALIZER

===================================================*/

/*
initializeApp() function me
ye lines add karo

searchHandler();

dropdownHandler();

loadSavedLanguage();

*/


/*==================================================

        SEARCH

===================================================*/

function searchHandler() {

    const form = $(".nav-search");

    const input = $(".nav-search input");

    if (!form || !input) return;

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const keyword = input.value.trim();

        if (keyword === "") {

            input.focus();

            alert("Please enter a product name.");

            return;

        }

        console.log("Searching :", keyword);

    });

}

/*==================================================

        DROPDOWNS

===================================================*/

function dropdownHandler() {

    const languageButton = $(".language-btn");

    const languageDropdown = $(".language-dropdown");

    const accountButton = $(".nav-account");

    const accountDropdown = $(".account-dropdown");

    if (languageButton && languageDropdown) {

        languageButton.addEventListener("click", (event) => {

            event.stopPropagation();

            toggleClass(languageDropdown, "active");

            removeClass(accountDropdown, "active");

        });

    }

    if (accountButton && accountDropdown) {

        accountButton.addEventListener("click", (event) => {

            event.stopPropagation();

            toggleClass(accountDropdown, "active");

            removeClass(languageDropdown, "active");

        });

    }

    document.addEventListener("click", () => {

        removeClass(languageDropdown, "active");

        removeClass(accountDropdown, "active");

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            removeClass(languageDropdown, "active");

            removeClass(accountDropdown, "active");

        }

    });

}

/*==================================================

        LANGUAGE

===================================================*/

function loadSavedLanguage() {

    const selected = localStorage.getItem("language");

    if (!selected) return;

    const span = $(".language-btn span");

    if (span) {

        span.textContent = selected;

    }

}

const languageItems = $$(".language-dropdown li");

languageItems.forEach(item => {

    item.addEventListener("click", () => {

        const language = item.textContent;

        const span = $(".language-btn span");

        if (span) {

            span.textContent = language;

        }

        localStorage.setItem("language", language);

    });

});

/*==================================================

            HERO SLIDER
              PART - 3

===================================================*/

/*
initializeApp() me
ye line bhi add kar do

heroSlider();

*/


/*==================================================

            HERO SLIDER

===================================================*/

function heroSlider() {

    const slides = $$(".hero-slide");

    const dots = $$(".dot");

    const prev = $(".hero-prev");

    const next = $(".hero-next");

    const hero = $(".hero");

    if (slides.length === 0) return;

    let current = 0;

    let interval;

    function showSlide(index) {

        slides.forEach((slide) => {

            removeClass(slide, "active");

        });

        dots.forEach((dot) => {

            removeClass(dot, "active");

        });

        addClass(slides[index], "active");

        if (dots[index]) {

            addClass(dots[index], "active");

        }

        current = index;

    }

    function nextSlide() {

        current++;

        if (current >= slides.length) {

            current = 0;

        }

        showSlide(current);

    }

    function previousSlide() {

        current--;

        if (current < 0) {

            current = slides.length - 1;

        }

        showSlide(current);

    }

    function startSlider() {

        interval = setInterval(nextSlide, 5000);

    }

    function stopSlider() {

        clearInterval(interval);

    }

    if (next) {

        next.addEventListener("click", () => {

            nextSlide();

        });

    }

    if (prev) {

        prev.addEventListener("click", () => {

            previousSlide();

        });

    }

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

        });

    });

    if (hero) {

        hero.addEventListener("mouseenter", stopSlider);

        hero.addEventListener("mouseleave", startSlider);

    }

    showSlide(0);

    startSlider();

}

/*==================================================

        KEYBOARD SUPPORT

===================================================*/

document.addEventListener("keydown", (event) => {

    const next = $(".hero-next");

    const prev = $(".hero-prev");

    if (event.key === "ArrowRight") {

        if (next) {

            next.click();

        }

    }

    if (event.key === "ArrowLeft") {

        if (prev) {

            prev.click();

        }

    }

});

/*==================================================

            CART SYSTEM
               PART - 4

===================================================*/

/*
initializeApp()

me ye line bhi add karo

cartSystem();

*/


/*==================================================

            CART

===================================================*/

function cartSystem() {

    const buttons = $$(".add-cart-btn");

    const counter = $(".cart-count");

    let cart = Number(localStorage.getItem("cart")) || 0;

    updateCounter();

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            cart++;

            updateCounter();

            localStorage.setItem("cart", cart);

            showToast("Product Added To Cart");

        });

    });

    function updateCounter() {

        if (counter) {

            counter.textContent = cart;

        }

    }

}


/*==================================================

            TOAST

===================================================*/

function showToast(message) {

    let toast = $(".toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.className = "toast";

        document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}

/*==================================================

        ADVANCED FEATURES
             PART - 5

===================================================*/

/*
initializeApp()

me ye functions bhi add karo

darkMode();

scrollReveal();

liveSearch();

keyboardShortcuts();

*/


/*==================================================

            DARK MODE

===================================================*/

function darkMode() {

    const toggle = $(".theme-toggle");

    if (!toggle) return;

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

    }

    toggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const theme = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        localStorage.setItem("theme", theme);

    });

}


/*==================================================

        LIVE SEARCH (Basic)

===================================================*/

function liveSearch() {

    const input = $(".nav-search input");

    if (!input) return;

    const products = [

        "Laptop",
        "Mouse",
        "Keyboard",
        "Monitor",
        "Headphones",
        "Smart Watch",
        "Shoes",
        "Books",
        "Camera",
        "Tablet",
        "Mobile",
        "Gaming Chair"

    ];

    input.addEventListener("input", () => {

        const value = input.value.trim().toLowerCase();

        if (value.length < 2) {

            console.clear();

            return;

        }

        const result = products.filter(product => {

            return product.toLowerCase().includes(value);

        });

        console.clear();

        console.table(result);

    });

}


/*==================================================

        SCROLL REVEAL

===================================================*/

function scrollReveal() {

    const elements = document.querySelectorAll(

        ".shop-card,.product-card,.recommend-card,.service-card"

    );

    if (elements.length === 0) return;

    elements.forEach(element => {

        element.style.opacity = "0";

        element.style.transform = "translateY(40px)";

        element.style.transition =

            "opacity .6s ease, transform .6s ease";

    });

    function reveal() {

        elements.forEach(element => {

            const top = element.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                element.style.opacity = "1";

                element.style.transform = "translateY(0)";

            }

        });

    }

    reveal();

    window.addEventListener("scroll", reveal);

}


/*==================================================

        KEYBOARD SHORTCUTS

===================================================*/

function keyboardShortcuts() {

    document.addEventListener("keydown", (event) => {

        /* Focus Search */

        if (event.key === "/") {

            const input = $(".nav-search input");

            if (input) {

                event.preventDefault();

                input.focus();

            }

        }

        /* Scroll Top */

        if (event.key === "Home") {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }

    });

}

/*==================================================

            Parshop
            PART - 6

===================================================*/

/*
initializeApp()

me ye bhi add karo

mobileMenu();

lazyImages();

pageLoader();

wishlistSystem();

*/


/*==================================================

            MOBILE MENU

===================================================*/

function mobileMenu() {

    const menuButton = $(".menu-btn");

    const menu = $(".sub-nav-left");

    if (!menuButton || !menu) return;

    menuButton.addEventListener("click", () => {

        menu.classList.toggle("mobile-active");

    });

}

/*==================================================

            LAZY IMAGE

===================================================*/

function lazyImages() {

    const images = document.querySelectorAll("img");

    if (images.length === 0) return;

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const image = entry.target;

                image.classList.add("loaded");

                observer.unobserve(image);

            }

        });

    });

    images.forEach(image => {

        observer.observe(image);

    });

}

/*==================================================

            PAGE LOADER

===================================================*/

function pageLoader() {

    const loader = $(".loader");

    if (!loader) return;

    window.addEventListener("load", () => {

        loader.classList.add("hide");

        setTimeout(() => {

            loader.remove();

        }, 500);

    });

}

/*==================================================

            WISHLIST

===================================================*/

function wishlistSystem() {

    const buttons = $$(".wishlist-btn");

    if (buttons.length === 0) return;

    let wishlist = JSON.parse(

        localStorage.getItem("wishlist")

    ) || [];

    buttons.forEach((button, index) => {

        button.addEventListener("click", () => {

            button.classList.toggle("active");

            if (button.classList.contains("active")) {

                wishlist.push(index);

                showToast("Added to Wishlist ❤️");

            }

            else {

                wishlist = wishlist.filter(

                    item => item !== index

                );

                showToast("Removed from Wishlist");

            }

            localStorage.setItem(

                "wishlist",

                JSON.stringify(wishlist)

            );

        });

    });

}

/*==================================================

        IMAGE LOADED EFFECT

===================================================*/

window.addEventListener("load", () => {

    document.querySelectorAll("img").forEach(image => {

        image.style.transition = ".4s";

    });

});

/*==================================================

            PERFORMANCE

===================================================*/

window.addEventListener("pageshow", () => {

    console.log("Parshop Ready");

});

// Store original full labels in memory so they don't get lost permanently
const selectEl = document.getElementById('languageSelector');
const originalLabels = Array.from(selectEl.options).map(opt => opt.text);

// Run once on load to show the initial short format (🇮🇳 HI)
window.addEventListener('DOMContentLoaded', () => {
    updateDisplay(selectEl);
});

// Reset full text when opening the dropdown menu
selectEl.addEventListener('mousedown', () => {
    Array.from(selectEl.options).forEach((opt, index) => {
        opt.text = originalLabels[index];
    });
});

// Shrink text down to only Flag + Shortcut right after choosing
function updateDisplay(select) {
    const selectedOption = select.options[select.selectedIndex];
    const shortText = selectedOption.getAttribute('data-short');

    // Delay slightly so the change happens right after user selection finishes
    setTimeout(() => {
        selectedOption.text = shortText;
    }, 1);
}

document.addEventListener("DOMContentLoaded", () => {
    const navItems = document.querySelectorAll(".sub-nav-left a, .sub-nav-left button");
    const slider = document.querySelector(".slider-bar");
    const navContainer = document.querySelector(".sub-nav-left");

    // Function to calculate width and position
    function moveSlider(element) {
        // Get dimensions of the hovered item and the container
        const itemRect = element.getBoundingClientRect();
        const containerRect = navContainer.getBoundingClientRect();

        // Calculate the exact left position (accounting for horizontal scrolling if any)
        const leftPosition = itemRect.left - containerRect.left + navContainer.scrollLeft;

        // Apply width and position to the slider
        slider.style.width = `${element.offsetWidth}px`;
        slider.style.left = `${leftPosition}px`;
    }

    // 1. Set the initial resting position on the active item
    const activeItem = document.querySelector(".active-item") || navItems[0];
    if (activeItem) {
        // Small timeout ensures fonts are loaded before calculating width
        setTimeout(() => moveSlider(activeItem), 100);
    }

    // 2. Move slider on hover
    navItems.forEach(item => {
        item.addEventListener("mouseenter", function (e) {
            moveSlider(e.currentTarget);
        });
    });

    // 3. Snap slider back to the active item when mouse leaves the navbar
    navContainer.addEventListener("mouseleave", () => {
        if (activeItem) {
            moveSlider(activeItem);
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================
       1. LANGUAGE DROPDOWN LOGIC
    ========================================== */
    const langSelector = document.getElementById("languageSelector");
    
    if (langSelector) {
        // Loop through all options and permanently set their visible text to the short version
        Array.from(langSelector.options).forEach(option => {
            const shortText = option.getAttribute("data-short");
            if (shortText) {
                option.text = shortText; 
            }
        });
    }

    /* ==========================================
       2. SUB-NAVIGATION SLIDER LOGIC
    ========================================== */
    const navItems = document.querySelectorAll(".sub-nav-left a, .sub-nav-left button");
    const slider = document.querySelector(".slider-bar");
    const navContainer = document.querySelector(".sub-nav-left");

    // Only run this logic if the slider elements exist on the page
    if (slider && navContainer && navItems.length > 0) {
        
        function moveSlider(element) {
            const itemRect = element.getBoundingClientRect();
            const containerRect = navContainer.getBoundingClientRect();
            
            // Calculate exact left position, accounting for any scrolling
            const leftPosition = itemRect.left - containerRect.left + navContainer.scrollLeft;
            
            // Apply widths and offsets to animate
            slider.style.width = `${element.offsetWidth}px`;
            slider.style.left = `${leftPosition}px`;
        }

        // Set initial resting position 
        const activeItem = document.querySelector(".sub-nav-left .active-item") || navItems[0];
        if (activeItem) {
            setTimeout(() => moveSlider(activeItem), 100); 
        }

        // Move slider on hover
        navItems.forEach(item => {
            item.addEventListener("mouseenter", function(e) {
                moveSlider(e.currentTarget);
            });
        });

        // Snap slider back to active item when mouse leaves the navbar
        navContainer.addEventListener("mouseleave", () => {
            if (activeItem) {
                moveSlider(activeItem);
            }
        });
    }
});
