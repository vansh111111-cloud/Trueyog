"use strict";

/*=========================================================
TRUE YOG
PRIVACY PAGE
=========================================================*/

/*=========================================================
SMOOTH SCROLL TO HASH LINKS
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});

/*=========================================================
CURRENT YEAR (Fallback)
=========================================================*/

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}

/*=========================================================
PAGE LOADED
=========================================================*/

window.addEventListener("load", () => {

    console.log("TRUE YOG Privacy Policy Loaded");

});
