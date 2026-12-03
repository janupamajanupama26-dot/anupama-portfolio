console.log("Welcome to Anupama's Portfolio!");
const workButton = document.querySelector(".hero-content button");

workButton.addEventListener("click", function() {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
});
// Typing Animation
const typingElement = document.querySelector("#typing-text");

const roles = [
    "CSE Student",
    "Web Developer",
    "Tech Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let currentRole = roles[roleIndex];

    if (deleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } 
    else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = deleting ? 60 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    } 
    else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 300;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
// Back to Top Button
const topButton = document.querySelector("#topButton");

// Show button when scrolling
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    }
    else {
        topButton.style.display = "none";
    }

});

// Scroll to top when clicked
topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// Dynamic Copyright Year
const year = document.querySelector("#currentYear");

year.textContent = new Date().getFullYear();