/* =====================================
   🎵 MUSIC PALING ATAS (SAFE VERSION)
===================================== */

let music;
let musicBtn;
let isPlaying = false;

window.addEventListener("DOMContentLoaded", function(){

music = document.getElementById("bg-music");
musicBtn = document.getElementById("musicBtn");

if(musicBtn && music){
musicBtn.addEventListener("click", function(){

if(!isPlaying){

// set menit 1 setelah user klik
music.currentTime = 60;

music.play().then(()=>{
musicBtn.innerText = "🔊";
isPlaying = true;
}).catch(err=>{
console.log("Audio blocked:", err);
});

}else{

music.pause();
musicBtn.innerText = "🔇";
isPlaying = false;

}

});
}

});


/* =====================================
   🎞 MUSEUM SLIDER
===================================== */

window.addEventListener("DOMContentLoaded", function(){

const cards = document.querySelectorAll(".card");
const caption = document.getElementById("caption");

let current = 0;

function updateSlider(){

if(cards.length === 0) return;

cards.forEach((card,index)=>{
card.classList.remove("active","left","right");

if(index === current){
card.classList.add("active");
}
else if(index === (current - 1 + cards.length) % cards.length){
card.classList.add("left");
}
else if(index === (current + 1) % cards.length){
card.classList.add("right");
}
});

if(caption){
caption.textContent = captions[current % captions.length];
}
}

window.next = function(){
current = (current + 1) % cards.length;
updateSlider();
}

window.prev = function(){
current = (current - 1 + cards.length) % cards.length;
updateSlider();
}

updateSlider();

});


/* =====================================
   💎 TREASURE BOX
===================================== */

window.addEventListener("DOMContentLoaded", function(){

const chest = document.querySelector(".chest");
const treasurePhotos = document.querySelector(".treasure-photos");

if(chest && treasurePhotos){
chest.addEventListener("click", function(){
chest.classList.toggle("open");

if(chest.classList.contains("open")){
treasurePhotos.style.display = "flex";
}else{
treasurePhotos.style.display = "none";
}
});
}

});


/* =====================================
   💌 POPUP SURAT
===================================== */

window.addEventListener("DOMContentLoaded", function(){

const popup = document.getElementById("popup");
const openBtn = document.querySelector(".open-btn");
const closeBtn = document.querySelector(".close-popup");

if(openBtn && popup){
openBtn.addEventListener("click", function(){
popup.style.display = "flex";
});
}

if(closeBtn && popup){
closeBtn.addEventListener("click", function(){
popup.style.display = "none";
});
}

window.addEventListener("click", function(e){
if(e.target === popup){
popup.style.display = "none";
}
});

});