
const roles = [
    "Frontend Developer ",
    "Designer ",
    "Python Programmer ",
    "Creator "
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    let current = roles[roleIndex];
    let display = document.getElementById("typing");

    if (isDeleting) {
        display.textContent = current.substring(0, charIndex--);
    } else {
        display.textContent = current.substring(0, charIndex++);
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === current.length) {
        speed = 1200;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
