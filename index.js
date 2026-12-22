const sidebar =document.querySelector(".nav-links");
const menuIcon =document.getElementById("menu");
const closeIcon =document.getElementById("close");

menuIcon.addEventListener("click",()=>{
    sidebar.classList.add("show");
    console.log("clicked");
});
closeIcon.addEventListener("click",()=>{
    sidebar.classList.remove("show");
})