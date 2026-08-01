// ===============================
// LeadSense AI Dashboard
// ===============================

console.log("Dashboard Loaded Successfully");

// -------------------------------
// Animated Counter
// -------------------------------

const cards = document.querySelectorAll(".card h2");

cards.forEach(card => {

    let text = card.innerText;

    if(text.includes("%")){

        let value = parseInt(text);

        let count = 0;

        let timer = setInterval(()=>{

            count++;

            card.innerText = count + "%";

            if(count >= value){

                clearInterval(timer);

            }

        },20);

    }

    else{

        let value = parseInt(text);

        let count = 0;

        let speed = Math.ceil(value / 80);

        let timer = setInterval(()=>{

            count += speed;

            if(count >= value){

                card.innerText = value;

                clearInterval(timer);

            }

            else{

                card.innerText = count;

            }

        },15);

    }

});

// -------------------------------
// Welcome Notification
// -------------------------------

setTimeout(()=>{

alert("Welcome to LeadSense AI Dashboard 🚀");

},700);

// -------------------------------
// Highlight Table Row
// -------------------------------

const rows=document.querySelectorAll("table tr");

rows.forEach((row,index)=>{

if(index!==0){

row.addEventListener("mouseover",()=>{

row.style.background="#1F2937";

});

row.addEventListener("mouseleave",()=>{

row.style.background="transparent";

});

}

});

// -------------------------------
// Live Clock
// -------------------------------

const header=document.querySelector("header");

const clock=document.createElement("span");

clock.style.marginLeft="20px";

clock.style.fontWeight="600";

clock.style.color="#00BFFF";

header.appendChild(clock);

function updateClock(){

const now=new Date();

clock.innerHTML=now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

// -------------------------------
// Random Notification
// -------------------------------

const notifications=[

"✅ New Lead Added",

"📈 High Priority Lead Received",

"⚠ SLA Warning",

"🤖 AI Score Updated",

"👨‍💼 Lead Assigned Successfully"

];

setInterval(()=>{

console.log(

notifications[Math.floor(Math.random()*notifications.length)]

);

},5000);