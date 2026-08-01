document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("email").value;

let password=document.getElementById("password").value;

if(email==="admin@leadsense.com" && password==="admin123"){

alert("Login Successful!");

window.location.href="dashboard.html";

}
else{

alert("Invalid Email or Password");

}

});