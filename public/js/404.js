/* ========================================= */
/* TRUE YOG - 404 PAGE ANIMATION */
/* ========================================= */

/* Simple fade-in effect */

document.addEventListener("DOMContentLoaded", () => {

    const wrapper = document.querySelector(".error-wrapper");

    wrapper.style.opacity = 0;
    wrapper.style.transform = "translateY(20px)";

    setTimeout(() => {

        wrapper.style.transition = "all 0.8s ease";
        wrapper.style.opacity = 1;
        wrapper.style.transform = "translateY(0)";

    }, 100);

});
