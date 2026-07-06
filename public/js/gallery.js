/* ========================================= */
/* TRUE YOG - GALLERY JS */
/* ========================================= */

/* ========================================= */
/* AOS INIT */
/* ========================================= */

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

/* ========================================= */
/* FILTER SYSTEM */
/* ========================================= */

const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        // remove active state
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        galleryItems.forEach(item => {

            const itemClasses = item.classList;

            // SHOW ALL
            if (filter === "all") {

                showItem(item);

            } else {

                // MATCH CATEGORY
                if (itemClasses.contains(filter)) {
                    showItem(item);
                } else {
                    hideItem(item);
                }

            }

        });

    });

});

/* ========================================= */
/* SHOW / HIDE ANIMATION FUNCTIONS */
/* ========================================= */

function showItem(item) {

    item.style.display = "block";

    setTimeout(() => {
        item.style.opacity = "1";
        item.style.transform = "scale(1)";
    }, 50);

}

function hideItem(item) {

    item.style.opacity = "0";
    item.style.transform = "scale(0.85)";

    setTimeout(() => {
        item.style.display = "none";
    }, 300);

}

/* ========================================= */
/* LIGHTBOX (CLICK TO ENLARGE IMAGE) */
/* ========================================= */

// Create lightbox elements dynamically
const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <div class="lightbox-content">
        <span class="close-btn">&times;</span>
        <img src="" alt="Gallery Image">
    </div>
`;

document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector("img");
const closeBtn = lightbox.querySelector(".close-btn");

/* OPEN LIGHTBOX */

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const img = item.querySelector("img");

        lightboxImg.src = img.src;
        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

/* CLOSE LIGHTBOX */

closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        closeLightbox();
    }

});

function closeLightbox() {

    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";

}

/* ========================================= */
/* SCROLL REVEAL ENHANCEMENT */
/* ========================================= */

window.addEventListener("scroll", () => {

    galleryItems.forEach(item => {

        const rect = item.getBoundingClientRect();

        if (rect.top < window.innerHeight - 80) {
            item.classList.add("visible");
        }

    });

});
