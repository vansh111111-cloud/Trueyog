/*=========================================================
TRUE YOG
Premium Website JavaScript
Author : Vansh Bainsla
Version : 1.0
=========================================================*/

"use strict";

/*=========================================================
SELECTORS
=========================================================*/

const header = document.querySelector("#header");

const scrollProgress = document.querySelector(".scroll-progress");

const hamburger = document.querySelector(".hamburger");

const mobileMenu = document.querySelector(".mobile-menu");

const mobileOverlay = document.querySelector(".mobile-overlay");

const closeMenu = document.querySelector(".close-menu");

const mobileLinks = document.querySelectorAll(".mobile-menu a");

const searchBtn = document.querySelector(".search-btn");

const searchOverlay = document.querySelector(".search-overlay");

const closeSearch = document.querySelector(".close-search");

const backToTop = document.querySelector(".back-to-top");



/*=========================================================
STICKY HEADER
=========================================================*/

function stickyHeader(){

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", stickyHeader);



/*=========================================================
SCROLL PROGRESS BAR
=========================================================*/

function updateScrollProgress(){

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    scrollProgress.style.width = progress + "%";

}

window.addEventListener("scroll", updateScrollProgress);



/*=========================================================
BACK TO TOP BUTTON
=========================================================*/

function toggleBackToTop(){

    if(window.scrollY > 400){

        backToTop.classList.add("active");

    }

    else{

        backToTop.classList.remove("active");

    }

}

window.addEventListener("scroll", toggleBackToTop);



backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});



/*=========================================================
OPEN MOBILE MENU
=========================================================*/

hamburger.addEventListener("click",()=>{

    mobileMenu.classList.add("active");

    mobileOverlay.classList.add("active");

    document.body.style.overflow="hidden";

});



/*=========================================================
CLOSE MOBILE MENU
=========================================================*/

function closeMobileMenu(){

    mobileMenu.classList.remove("active");

    mobileOverlay.classList.remove("active");

    document.body.style.overflow="";

}

closeMenu.addEventListener("click",closeMobileMenu);

mobileOverlay.addEventListener("click",closeMobileMenu);



/*=========================================================
CLOSE MENU WHEN LINK IS CLICKED
=========================================================*/

mobileLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        closeMobileMenu();

    });

});
/*=========================================================
SEARCH OVERLAY
=========================================================*/

function openSearch(){

    searchOverlay.classList.add("active");

    document.body.style.overflow="hidden";

}

function closeSearchOverlay(){

    searchOverlay.classList.remove("active");

    document.body.style.overflow="";

}

searchBtn.addEventListener("click",openSearch);

closeSearch.addEventListener("click",closeSearchOverlay);



/*=========================================================
ESC KEY SUPPORT
=========================================================*/

document.addEventListener("keydown",(event)=>{

    if(event.key==="Escape"){

        closeMobileMenu();

        closeSearchOverlay();

    }

});



/*=========================================================
CLICK OUTSIDE SEARCH BOX
=========================================================*/

searchOverlay.addEventListener("click",(event)=>{

    if(event.target===searchOverlay){

        closeSearchOverlay();

    }

});



/*=========================================================
ACTIVE NAVIGATION LINK
=========================================================*/

const currentPath=window.location.pathname;

const navLinks=document.querySelectorAll(
"#header nav a, .mobile-menu nav a"
);

navLinks.forEach(link=>{

    const href=link.getAttribute("href");

    if(href===currentPath){

        link.classList.add("active");

    }

});



/*=========================================================
HEADER SHADOW
=========================================================*/

window.addEventListener("scroll",()=>{

    if(window.scrollY>15){

        header.style.boxShadow=
        "0 18px 40px rgba(0,0,0,.08)";

    }

    else{

        header.style.boxShadow="none";

    }

});



/*=========================================================
SMOOTH SCROLL FOR HASH LINKS
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",(event)=>{

        const target=document.querySelector(

            anchor.getAttribute("href")

        );

        if(!target) return;

        event.preventDefault();

        target.scrollIntoView({

            behavior:"smooth",

            block:"start"

        });

    });

});



/*=========================================================
LAZY IMAGE ANIMATION
=========================================================*/

const revealItems=document.querySelectorAll(

".reveal"

);

const revealObserver=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:.15

}

);

revealItems.forEach(item=>{

revealObserver.observe(item);

});



/*=========================================================
AOS INITIALIZATION
=========================================================*/

if(typeof AOS!=="undefined"){

AOS.init({

duration:1000,

once:true,

offset:120,

easing:"ease-in-out"

});

}



/*=========================================================
PREVENT FORM RESUBMIT
=========================================================*/

window.history.replaceState(

null,

null,

window.location.href

);



/*=========================================================
WINDOW LOAD
=========================================================*/

window.addEventListener("load",()=>{

stickyHeader();

updateScrollProgress();

toggleBackToTop();

});



/*=========================================================
END OF PART 2
=========================================================*/
"use strict";

/*=========================================================
CURRENT YEAR
=========================================================*/

const currentYear = document.getElementById("currentYear");

if(currentYear){

    currentYear.textContent = new Date().getFullYear();

}

/*=========================================================
NEWSLETTER FORM
=========================================================*/

const newsletterForm =
document.querySelector(".newsletter-form");

if(newsletterForm){

    newsletterForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const email =
        newsletterForm.querySelector("input").value.trim();

        if(email===""){

            alert("Please enter your email address.");

            return;

        }

        alert("Thank you for subscribing to TRUE YOG!");

        newsletterForm.reset();

    });

}

/*=========================================================
FOOTER FADE ANIMATION
=========================================================*/

const footer=document.querySelector(".footer");

if(footer){

    footer.style.opacity="1";

}
