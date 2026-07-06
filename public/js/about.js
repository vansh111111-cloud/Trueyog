/* ========================================= */
/* TRUE YOG - ABOUT PAGE JS */
/* ========================================= */

/* ========================================= */
/* AOS INIT */
/* ========================================= */

AOS.init({
    duration: 1000,
    once: true,
    offset: 120
});

/* ========================================= */
/* COUNTER ANIMATION (ACHIEVEMENTS) */
/* ========================================= */

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {

    const target = parseInt(counter.dataset.target);
    let current = 0;

    const timer = setInterval(() => {

        const increment = Math.ceil(target / 100);

        current += increment;

        if (current >= target) {
            counter.innerText = target.toLocaleString() + "+";
            clearInterval(timer);
        } else {
            counter.innerText = current.toLocaleString();
        }

    }, 20);

}

const achievementSection = document.querySelector(".achievement-section");

if (achievementSection) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                counters.forEach(counter => animateCounter(counter));

                observer.disconnect();

            }

        });

    }, {
        threshold: 0.3
    });

    observer.observe(achievementSection);

}

/* ========================================= */
/* SOFT HOVER ENHANCEMENT (OPTIONAL UX POLISH) */
/* ========================================= */

const cards = document.querySelectorAll(
    ".trainer-card, .choose-card, .testimonial-card, .studio-item"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transition = "0.3s ease";
    });

});

/* ========================================= */
/* SMOOTH SCROLL (ANCHORS IF USED) */
/* ========================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
console.log("about.js loaded");
console.log("Counters:", counters.length);
console.log("Achievement section:", achievementSection);
