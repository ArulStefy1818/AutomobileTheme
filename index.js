// HEADER SCROLL

const header =
document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY > 80){

header.classList.add("scrolled");

}

else{

header.classList.remove("scrolled");

}

});



// MOBILE MENU

const hamburger =
document.getElementById("hamburger");

const mobileMenu =
document.getElementById("mobileMenu");

const closeMenu =
document.getElementById("closeMenu");

const overlay =
document.getElementById("overlay");

if (overlay) {
    overlay.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        overlay.classList.remove("active");
    });
}


hamburger.addEventListener("click",()=>{

mobileMenu.classList.add("active");

overlay.classList.add("active");

});


closeMenu.addEventListener("click",()=>{

mobileMenu.classList.remove("active");

overlay.classList.remove("active");

});


overlay.addEventListener("click",()=>{

mobileMenu.classList.remove("active");

overlay.classList.remove("active");

});



// VIDEO SLIDER

const videos =
document.querySelectorAll(".bg-video");

let current = 0;


if(videos.length){

videos[current].play();

videos.forEach(video=>{

video.addEventListener("ended",()=>{

videos[current].pause();

videos[current].currentTime=0;

videos[current].classList.remove("active");

current++;

if(current>=videos.length){

current=0;

}

videos[current].classList.add("active");

videos[current].play();

});

});

}



// SCROLL ANIMATION

const scrollItems =
document.querySelectorAll(

".scroll-show, .reveal"

);


function showOnScroll(){

scrollItems.forEach(item=>{

const top =
item.getBoundingClientRect().top;

const trigger =
window.innerHeight - 120;


if(top < trigger){

item.classList.add("active");

}

});

}


window.addEventListener(

"scroll",

showOnScroll

);


showOnScroll();

// testmonial page
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index){

    if(index >= slides.length){
        currentSlide = 0;
    }

    if(index < 0){
        currentSlide = slides.length - 1;
    }

    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    slides[currentSlide].classList.add("active");
}

function changeSlide(direction){
    currentSlide += direction;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    if(currentSlide < 0){
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}

showSlide(currentSlide);

setInterval(() => {
    changeSlide(1);
}, 5000);

// Wait until page fully loads
window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    // Show loader for 3 seconds
    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        // Remove loader completely
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);

    }, 3000);

});

