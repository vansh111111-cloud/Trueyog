/* ========================================= */
/* TRUE YOG - HOME PAGE JS
/* Premium Interaction System
/* ========================================= */


/* =========================
   AOS INIT (ANIMATIONS)
========================= */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 120,
            easing: "ease-in-out"
        });
    }

    startCounters();
    scrollEffects();
});


/* =========================
   STATS COUNTER ANIMATION
========================= */

function startCounters() {

    const counters = document.querySelectorAll(".counter");

    const speed = 200;

    counters.forEach(counter => {

        const updateCount = () => {

            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;

            const increment = Math.ceil(target / speed);

            if (count < target) {
                counter.innerText = count + increment;
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };

        // start when visible
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(counter);
                }
            });
        }, {
            threshold: 0.6
        });

        observer.observe(counter);
    });
}


/* =========================
   SCROLL EFFECTS (UX POLISH)
========================= */

function scrollEffects() {

    const header = document.querySelector(".header"); // if you have sticky header
    const scrollProgress = document.querySelector(".scroll-progress");

    window.addEventListener("scroll", () => {

        let scrollTop = window.scrollY;
        let docHeight = document.body.scrollHeight - window.innerHeight;
        let scrollPercent = (scrollTop / docHeight) * 100;

        // scroll progress bar
        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + "%";
        }

        // header shrink effect (if exists)
        if (header) {
            if (scrollTop > 80) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }

    });
}


/* =========================
   EXTRA PREMIUM UX TOUCH
========================= */

// smooth anchor scrolling (if you add internal links later)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });

});
/*==================================================
        PREMIUM 3D TESTIMONIAL CAROUSEL
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const track = document.querySelector(".testimonial-track");

    if (!track) return;

    let cards = Array.from(track.querySelectorAll(".testimonial-card"));

    let current = 1;

    let autoSlide;

    function updateCarousel() {

        cards.forEach(card => {

            card.classList.remove(
                "active",
                "left",
                "right",
                "hidden"
            );

        });

        cards[current].classList.add("active");

        const left =
            (current - 1 + cards.length) % cards.length;

        const right =
            (current + 1) % cards.length;

        cards[left].classList.add("left");

        cards[right].classList.add("right");

    }

    function nextSlide() {

        current++;

        if (current >= cards.length) {

            current = 0;

        }

        updateCarousel();

    }

    function prevSlide() {

        current--;

        if (current < 0) {

            current = cards.length - 1;

        }

        updateCarousel();

    }

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(() => {

            nextSlide();

        }, 3500);

    }

    function stopAutoSlide() {

        clearInterval(autoSlide);

    }

    updateCarousel();

    startAutoSlide();

    track.addEventListener("mouseenter", () => {

        stopAutoSlide();

    });

    track.addEventListener("mouseleave", () => {

        startAutoSlide();

    });

    /*==============================
            TOUCH SUPPORT
    ==============================*/

    let startX = 0;

    let endX = 0;

    track.addEventListener("touchstart", e => {

        startX = e.touches[0].clientX;

        stopAutoSlide();

    });

    track.addEventListener("touchmove", e => {

        endX = e.touches[0].clientX;

    });

    track.addEventListener("touchend", () => {

        let distance = startX - endX;

        if (Math.abs(distance) > 50) {

            if (distance > 0) {

                nextSlide();

            } else {

                prevSlide();

            }

        }

        startAutoSlide();

    });

    /*==============================
         SHINE EFFECT
    ==============================*/

    cards.forEach(card => {

        const shine = document.createElement("div");

        shine.className = "shine";

        card.appendChild(shine);

    });

});
