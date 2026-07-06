/* ========================================= */
/* TRUE YOG - CLASSES PAGE JS */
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
/* CLASS FILTER SYSTEM */
/* ========================================= */

const filterBtns = document.querySelectorAll(".filter-btn");
const classCards = document.querySelectorAll(".class-card");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        // remove active class
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        classCards.forEach(card => {

            const category = card.classList;

            // Show all
            if (filter === "all") {

                card.style.display = "block";
                setTimeout(() => card.style.opacity = "1", 50);

            } else {

                // match category
                if (category.contains(filter)) {

                    card.style.display = "block";
                    setTimeout(() => card.style.opacity = "1", 50);

                } else {

                    card.style.opacity = "0";

                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300);

                }

            }

        });

    });

});

/* ========================================= */
/* SCROLL REVEAL ENHANCEMENT */
/* ========================================= */

window.addEventListener("scroll", () => {

    const cards = document.querySelectorAll(".class-card");

    cards.forEach(card => {

        const rect = card.getBoundingClientRect();

        if (rect.top < window.innerHeight - 100) {
            card.classList.add("visible");
        }

    });

});
