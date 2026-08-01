// ===============================
// LeadSense AI - Add Lead
// ===============================

console.log("Add Lead Page Loaded");

// ----------------------------
// Get Elements
// ----------------------------

const calculateBtn = document.getElementById("calculateBtn");
const leadScore = document.getElementById("leadScore");
const priority = document.getElementById("priority");
const leadForm = document.getElementById("leadForm");

// ----------------------------
// AI Lead Score Calculation
// ----------------------------

calculateBtn.addEventListener("click", function () {

    let score = 0;

    const budget = Number(document.getElementById("budget").value);
    const companySize = Number(document.getElementById("companySize").value);
    const decisionMaker = document.getElementById("decisionMaker").value;
    const source = document.getElementById("source").value;

    // Budget Score

    if (budget >= 500000) {

        score += 30;

    } else if (budget >= 300000) {

        score += 20;

    } else if (budget >= 100000) {

        score += 10;

    }

    // Company Size

    if (companySize >= 500) {

        score += 25;

    } else if (companySize >= 100) {

        score += 15;

    } else if (companySize >= 20) {

        score += 5;

    }

    // Decision Maker

    if (decisionMaker === "Yes") {

        score += 20;

    }

    // Lead Source

    switch (source) {

        case "Website":
            score += 15;
            break;

        case "LinkedIn":
            score += 15;
            break;

        case "Referral":
            score += 20;
            break;

        case "Facebook":
            score += 10;
            break;

        case "Instagram":
            score += 10;
            break;
    }

    if (score > 100) {

        score = 100;

    }

    leadScore.innerHTML = score;

    if (score >= 80) {

        priority.innerHTML = "🔥 High Priority";
        priority.style.color = "#22C55E";

    }

    else if (score >= 50) {

        priority.innerHTML = "🟡 Medium Priority";
        priority.style.color = "#FBBF24";

    }

    else {

        priority.innerHTML = "🔴 Low Priority";
        priority.style.color = "#EF4444";

    }

});

// ----------------------------
// Save Lead
// ----------------------------

leadForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let customer = document.getElementById("customerName").value;
    let company = document.getElementById("companyName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let leads = JSON.parse(localStorage.getItem("leads")) || [];

    // Duplicate Check

    let duplicate = leads.find(

        lead =>

        lead.email === email ||

        lead.phone === phone

    );

    if (duplicate) {

        alert("⚠ Duplicate Lead Found!");

        return;

    }

    let newLead = {

        id: "LS" + (100 + leads.length + 1),

        customer,

        company,

        email,

        phone,

        score: leadScore.innerHTML,

        priority: priority.innerHTML

    };

    leads.push(newLead);

    localStorage.setItem("leads", JSON.stringify(leads));

    alert("✅ Lead Saved Successfully");

    leadForm.reset();

    leadScore.innerHTML = "0";

    priority.innerHTML = "Low Priority";

    setTimeout(() => {

        window.location.href = "leads.html";

    }, 1000);

});

// ----------------------------
// Auto Calculate Hint
// ----------------------------

const inputs = document.querySelectorAll("input,select");

inputs.forEach(input => {

    input.addEventListener("change", () => {

        console.log("Lead Data Updated");

    });

});

// ----------------------------
// Welcome Notification
// ----------------------------

setTimeout(() => {

    console.log("AI Lead Scoring Ready");

}, 1000);