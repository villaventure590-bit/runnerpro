
/* =========================================
   RUNNERPRO - COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });


    // Close menu when clicking a navigation link

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navLinks.contains(event.target);

        const clickedMenuButton = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =========================================
   2. AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   3. DELIVERY FORM
========================================= */

const deliveryForm = document.getElementById("deliveryForm");

const formResult = document.getElementById("formResult");


if (deliveryForm && formResult) {

    deliveryForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Get form values

        const pickup = document.getElementById("pickup").value.trim();

        const dropoff = document.getElementById("dropoff").value.trim();

        const packageSize = document.getElementById("packageSize").value;

        const speed = document.getElementById("speed").value;


        // Validate input

        if (!pickup || !dropoff || !packageSize || !speed) {

            displayMessage("Please complete all delivery details.");

            return;

        }


        // Calculate sample fare

        let fare = 300;


        // Package size charges

        if (packageSize === "small") {

            fare += 0;

        } else if (packageSize === "medium") {

            fare += 150;

        } else if (packageSize === "large") {

            fare += 300;

        }


        // Express delivery charge

        if (speed === "express") {

            fare += 200;

        }


        // Show sample estimate

        formResult.innerHTML = `

            <strong>Delivery estimate prepared!</strong>

            <br><br>

            <strong>Pickup:</strong> ${escapeHTML(pickup)}

            <br>

            <strong>Destination:</strong> ${escapeHTML(dropoff)}

            <br>

            <strong>Package:</strong> ${escapeHTML(packageSize)}

            <br>

            <strong>Speed:</strong> ${escapeHTML(speed)}

            <br><br>

            <strong>Estimated Demo Fare: Rs. ${fare.toLocaleString("en-PK")}</strong>

            <br><br>

            This is a sample estimate. No real runner has been booked.

        `;


        formResult.classList.add("show");

        formResult.scrollIntoView({

            behavior: "smooth",

            block: "nearest"

        });

    });

}


/* =========================================
   4. DISPLAY FORM MESSAGE
========================================= */

function displayMessage(message) {

    if (!formResult) return;

    formResult.textContent = message;

    formResult.classList.add("show");

}


/* =========================================
   5. HTML ESCAPING
========================================= */

function escapeHTML(value) {

    const characters = {

        "&": "&amp;",

        "<": "&lt;",

        ">": "&gt;",

        '"': "&quot;",

        "'": "&#039;"

    };

    return String(value).replace(/[&<>"']/g, function (character) {

        return characters[character];

    });

}


/* =========================================
   6. APP SCREENSHOT SLIDER
========================================= */

const sliderTrack = document.getElementById("sliderTrack");

const sliderWindow = document.getElementById("sliderWindow");

const nextButton = document.getElementById("nextSlide");

const previousButton = document.getElementById("previousSlide");

const sliderDots = document.getElementById("sliderDots");


if (
    sliderTrack &&
    sliderWindow &&
    nextButton &&
    previousButton &&
    sliderDots
) {

    const slides = Array.from(sliderTrack.children);

    let currentSlide = 0;

    let autoSlide = null;


    // Number of screenshots visible at once

    function getVisibleSlides() {

        if (window.innerWidth <= 600) {

            return 1;

        }

        if (window.innerWidth <= 950) {

            return 2;

        }

        return 3;

    }


    // Maximum available position

    function getMaxSlide() {

        return Math.max(

            0,

            slides.length - getVisibleSlides()

        );

    }


    // Create navigation dots

    function createDots() {

        sliderDots.innerHTML = "";

        for (let i = 0; i <= getMaxSlide(); i++) {

            const dot = document.createElement("button");

            dot.className = "slider-dot";

            dot.type = "button";

            dot.setAttribute(

                "aria-label",

                "Show screenshot position " + (i + 1)

            );


            dot.addEventListener("click", function () {

                currentSlide = i;

                updateSlider();

                restartAutoSlide();

            });


            sliderDots.appendChild(dot);

        }

    }


    // Update slider position

    function updateSlider() {

        currentSlide = Math.max(

            0,

            Math.min(currentSlide, getMaxSlide())

        );


        const slide = slides[0];

        const slideWidth = slide.getBoundingClientRect().width;

        const gap = parseFloat(

            getComputedStyle(sliderTrack).gap

        ) || 0;


        const distance = slideWidth + gap;

        const position = currentSlide * distance;


        sliderTrack.style.transform =

            `translateX(${-position}px)`;


        // Update dots

        const dots = sliderDots.querySelectorAll(".slider-dot");

        dots.forEach(function (dot, index) {

            dot.classList.toggle(

                "active",

                index === currentSlide

            );

        });


        // Update buttons

        previousButton.disabled = currentSlide === 0;

        nextButton.disabled = currentSlide === getMaxSlide();

    }


    // Next screenshot

    function goNext() {

        if (currentSlide < getMaxSlide()) {

            currentSlide++;

        } else {

            currentSlide = 0;

        }

        updateSlider();

    }


    // Previous screenshot

    function goPrevious() {

        if (currentSlide > 0) {

            currentSlide--;

        } else {

            currentSlide = getMaxSlide();

        }

        updateSlider();

    }


    // Automatic slider

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(function () {

            goNext();

        }, 4000);

    }


    function stopAutoSlide() {

        if (autoSlide !== null) {

            clearInterval(autoSlide);

            autoSlide = null;

        }

    }


    function restartAutoSlide() {

        startAutoSlide();

    }


    // Button events

    nextButton.addEventListener("click", function () {

        goNext();

        restartAutoSlide();

    });


    previousButton.addEventListener("click", function () {

        goPrevious();

        restartAutoSlide();

    });


    // Pause when mouse is over the slider

    sliderWindow.addEventListener("mouseenter", stopAutoSlide);

    sliderWindow.addEventListener("mouseleave", startAutoSlide);


    // Mobile swipe support

    let touchStartX = 0;

    let touchEndX = 0;


    sliderWindow.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

        stopAutoSlide();

    }, { passive: true });


    sliderWindow.addEventListener("touchend", function (event) {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 45) {

            if (difference > 0) {

                goNext();

            } else {

                goPrevious();

            }

        }

        restartAutoSlide();

    }, { passive: true });


    // Recalculate on screen resize

    let resizeTimer;


    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            createDots();

            updateSlider();

        }, 150);

    });


    // Initialize slider

    createDots();

    updateSlider();

    startAutoSlide();

}


/* =========================================
   7. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(

    ".feature-card, .step-card, .review-card, .app-content, .app-image"

);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12

        }

    );


    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("revealed");

    });

}


/* =========================================
   RUNNERPRO JAVASCRIPT COMPLETE
========================================= */
const sliderRail = document.getElementById("sliderRail");
const prevBtn = document.getElementById("slidePrev");
const nextBtn = document.getElementById("slideNext");
const dotsContainer = document.getElementById("sliderDots");

const slideItems = Array.from(document.querySelectorAll(".mobile-slide"));
let activeSlide = 2; // "How will you use Runner Pro?" starts centered

function renderSlideOrder(targetIdx) {
  activeSlide = (targetIdx + slideItems.length) % slideItems.length;

  // Trigger a smooth slide-in pulse on the rail
  sliderRail.style.transform = "translateX(8px)";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      sliderRail.style.transform = "translateX(0px)";
    });
  });

  // Rotate slides so the selected screen moves smoothly into the center spotlight
  const total = slideItems.length;
  const ordered = [];
  for (let offset = -1; offset <= total - 2; offset++) {
    const idx = (activeSlide + offset + total) % total;
    ordered.push(slideItems[idx]);
  }

  ordered.forEach((slideEl) => {
    const isCurrent = Number(slideEl.dataset.idx) === activeSlide;
    slideEl.classList.toggle("is-active", isCurrent);
    sliderRail.appendChild(slideEl);
  });

  Array.from(dotsContainer.children).forEach((dot, idx) => {
    dot.classList.toggle("active", idx === activeSlide);
  });
}

slideItems.forEach((slideEl, idx) => {
  const dot = document.createElement("button");
  dot.className = `s-dot${idx === activeSlide ? " active" : ""}`;
  dot.setAttribute("aria-label", `View screen ${idx + 1}`);
  dot.addEventListener("click", () => renderSlideOrder(idx));
  dotsContainer.appendChild(dot);

  slideEl.addEventListener("click", () => {
    renderSlideOrder(Number(slideEl.dataset.idx));
  });
});

prevBtn?.addEventListener("click", () => renderSlideOrder(activeSlide - 1));
nextBtn?.addEventListener("click", () => renderSlideOrder(activeSlide + 1));

renderSlideOrder(activeSlide);

document.getElementById("requestNowBtn")?.addEventListener("click", (e) => {
  e.preventDefault();
  alert("Connect this button to your delivery booking form or modal.");
});