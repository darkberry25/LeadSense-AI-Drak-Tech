// ===============================
// LeadSense AI
// Leads Management System
// ===============================

const leadBody=document.getElementById("leadBody");

let leads=JSON.parse(localStorage.getItem("leads")) || [];

function loadLeads(){

leadBody.innerHTML="";

if(leads.length==0){

leadBody.innerHTML=`
<tr>

<td colspan="8">

No Leads Found

</td>

</tr>
`;

return;

}

leads.forEach((lead,index)=>{

let priorityColor="green";

if(lead.priority.includes("Medium")){

priorityColor="orange";

}

if(lead.priority.includes("Low")){

priorityColor="red";

}

leadBody.innerHTML+=`

<tr>

<td>${lead.id}</td>

<td>${lead.customer}</td>

<td>${lead.company}</td>

<td>${lead.email}</td>

<td>${lead.score}</td>

<td style="color:${priorityColor};font-weight:bold;">

${lead.priority}

</td>

<td>

Rep ${String.fromCharCode(65+(index%4))}

</td>

<td>

<button onclick="editLead(${index})">

Edit

</button>

<button onclick="deleteLead(${index})">

Delete

</button>

</td>

</tr>

`;

});

}

loadLeads();


// Search

document.getElementById("searchInput").addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let rows=document.querySelectorAll("#leadBody tr");

rows.forEach(row=>{

let txt=row.innerText.toLowerCase();

row.style.display=txt.includes(value)?"":"none";

});

});


// Filter

document.getElementById("filter").addEventListener("change",function(){

let value=this.value;

let rows=document.querySelectorAll("#leadBody tr");

rows.forEach(row=>{

if(value=="All Priority"){

row.style.display="";

return;

}

if(row.innerHTML.includes(value)){

row.style.display="";

}

else{

row.style.display="none";

}

});

});


// Delete

function deleteLead(index){

if(confirm("Delete this Lead?")){

leads.splice(index,1);

localStorage.setItem("leads",JSON.stringify(leads));

loadLeads();

}

}


// Edit

function editLead(index){

let lead=leads[index];

let customer=prompt("Customer Name",lead.customer);

if(customer!=null){

lead.customer=customer;

localStorage.setItem("leads",JSON.stringify(leads));

loadLeads();

}

}


// Notification

setTimeout(()=>{

console.log("Lead Management Loaded");

},1000);


// Counter

console.log("Total Leads : "+leads.length);