/* ========================================= */
/* TRUE YOG - CONTACT PAGE JS */
/* ========================================= */

/* ========================================= */
/* AOS INITIALIZATION */
/* ========================================= */

AOS.init({

    duration: 1000,
    once: true,
    offset: 120,
    easing: "ease-in-out"

});

/* ========================================= */
/* FAQ ACCORDION */
/* ========================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        const activeItem = document.querySelector(".faq-item.active");

        if (activeItem && activeItem !== item) {

            activeItem.classList.remove("active");

            activeItem.querySelector(".faq-answer").style.maxHeight = null;

        }

        item.classList.toggle("active");

        const answer = item.querySelector(".faq-answer");

        if (item.classList.contains("active")) {

            answer.style.maxHeight = answer.scrollHeight + "px";

        } else {

            answer.style.maxHeight = null;

        }

    });

});

/* ========================================= */
/* CONTACT FORM ANIMATION */
/* ========================================= */

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function () {

        const button = this.querySelector(".submit-btn");

        button.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Sending...';

        button.disabled = true;

    });

}
