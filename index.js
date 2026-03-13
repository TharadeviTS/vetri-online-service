// Enter website button smooth scroll

document.querySelector(".enter-btn").addEventListener("click",function(e){

e.preventDefault()

document.querySelector("#home").scrollIntoView({
behavior:"smooth"
})

})// Smooth scrolling

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click",function(e){

e.preventDefault()

let target = this.getAttribute("href")

document.querySelector(target).scrollIntoView({
behavior:"smooth"
})

})

})




// Sticky navbar effect

window.addEventListener("scroll",function(){

let header = document.querySelector("header")

if(window.scrollY > 50){

header.classList.add("scrolled")

}else{

header.classList.remove("scrolled")

}

})



// Service animation

let services = document.querySelectorAll(".service")

function revealServices(){

let windowHeight = window.innerHeight

services.forEach(service => {

let serviceTop = service.getBoundingClientRect().top

if(serviceTop < windowHeight - 100){

service.classList.add("show")

}

})

}

window.addEventListener("scroll",revealServices)



// Contact form

let contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit",function(e){

e.preventDefault()

alert("Your message has been sent successfully!")

contactForm.reset()

})