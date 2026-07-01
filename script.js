// Sticky Header Shadow

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";
    }
    else{
        header.style.boxShadow = "none";
    }

});


// Smooth Scroll for Anchor Links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });

    });

});


// Active Navigation Link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {
    link.addEventListener("click", function () {
        navItems.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});


// Fade Animation on Scroll

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".card,.info-card,.review-card").forEach(el => {

    observer.observe(el);

});

window.addEventListener("DOMContentLoaded", function () {

    const topBtn = document.getElementById("topBtn");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }

    });

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

const menuToggle=document.querySelector(".menu-toggle");
const navMenu=document.querySelector(".nav-links");
const overlay=document.querySelector(".overlay");
const icon=document.querySelector(".menu-toggle i");

menuToggle.addEventListener("click",()=>{

navMenu.classList.toggle("mobile-menu");
overlay.classList.toggle("show");

if(navMenu.classList.contains("mobile-menu")){

icon.classList.replace("fa-bars","fa-xmark");

}else{

icon.classList.replace("fa-xmark","fa-bars");

}

});

overlay.addEventListener("click",()=>{

navMenu.classList.remove("mobile-menu");
overlay.classList.remove("show");

icon.classList.replace("fa-xmark","fa-bars");

});