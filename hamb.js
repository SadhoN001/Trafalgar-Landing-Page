const hamburger = document.querySelector(".icon-hamburger")
const navDiv = document.querySelector(".navbarDiv")
// console.log(hamburger)

hamburger.addEventListener("click",()=>{
    hamburger.classList.toggle("active");
    navDiv.classList.toggle("active");
})