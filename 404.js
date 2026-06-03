// GO BACK BUTTON ANIMATION

const backBtn =
document.querySelector(".buttons button");

if(backBtn){

backBtn.addEventListener("mouseenter",()=>{

backBtn.style.transform =
"translateY(-5px) scale(1.03)";

});

backBtn.addEventListener("mouseleave",()=>{

backBtn.style.transform =
"translateY(0) scale(1)";

});

}



// PARALLAX GLOW EFFECT

document.addEventListener(

"mousemove",

(e)=>{

const glow1 =
document.querySelector(".glow1");

const glow2 =
document.querySelector(".glow2");

const x =
e.clientX / window.innerWidth;

const y =
e.clientY / window.innerHeight;


if(glow1){

glow1.style.transform =

`translate(
${x*40}px,
${y*40}px
)`;

}


if(glow2){

glow2.style.transform =

`translate(
${-x*40}px,
${-y*40}px
)`;

}

}

);



// FADE CONTENT ON LOAD

window.addEventListener(

"load",

()=>{

const content =
document.querySelector(".content");

content.style.opacity="0";

content.style.transform=
"translateY(50px)";


setTimeout(()=>{

content.style.transition=
"1s ease";

content.style.opacity="1";

content.style.transform=
"translateY(0)";

},200);

}

);