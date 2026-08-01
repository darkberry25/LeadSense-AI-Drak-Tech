// ===============================
// LeadSense AI - Main JavaScript
// ===============================

console.log("LeadSense AI Loaded Successfully");

// Smooth button animation
const getStartedBtn = document.querySelector(".left button");

if (getStartedBtn) {
    getStartedBtn.addEventListener("mouseenter", () => {
        getStartedBtn.style.transform = "scale(1.05)";
    });

    getStartedBtn.addEventListener("mouseleave", () => {
        getStartedBtn.style.transform = "scale(1)";
    });
}

// Animate feature cards on scroll
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0px)";

        }

    });
});

cards.forEach(card => {

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition="0.8s";

    observer.observe(card);

});

// Fake live dashboard counter
const stats = document.querySelectorAll(".box b");

stats.forEach(stat => {

    let value = parseInt(stat.innerText);

    let start = 0;

    let speed = Math.max(10, Math.floor(value / 50));

    const counter = setInterval(() => {

        start += speed;

        if(start >= value){

            stat.innerText = value + (stat.innerText.includes("%") ? "%" : "");

            clearInterval(counter);

        }else{

            stat.innerText = start;

        }

    },20);

});

// Welcome message
setTimeout(()=>{

console.log("Welcome to LeadSense AI");

},1000);