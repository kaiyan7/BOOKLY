const container=document.querySelector(".container");
const loginBtn=document.querySelector(".login-btn");
const registerBtn=document.querySelector(".register-btn");
const formBoxes=document.querySelectorAll(".form-box");

registerBtn.addEventListener("click",()=>{
    container.classList.add("active"); 
});

loginBtn.addEventListener("click",()=>{
    container.classList.remove("active"); 
});