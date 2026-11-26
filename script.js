
// 1. Typing animation

const typing = document.getElementById("typing");

const words = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    typing.textContent = currentWord.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// 2. Interactive 3D profile card

const imageCard = document.getElementById("imageCard");
const homeImage = document.querySelector(".home-image");

homeImage.addEventListener("mousemove", (event) => {

    const rect = imageCard.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (centerY - y) / 12;
    const rotateY = (x - centerX) / 12;

    imageCard.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
});

homeImage.addEventListener("mouseleave", () => {
    imageCard.style.transform =
        "rotateX(0deg) rotateY(0deg) scale(1)";
});


// 3. Mobile navigation

const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");

menu.addEventListener("click", () => {
    navbar.classList.toggle("show");

    menu.textContent = navbar.classList.contains("show")
        ? "✕"
        : "☰";
});

document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menu.textContent = "☰";
    });
});


// 4. Automatic copyright year

document.getElementById("year").textContent =
    new Date().getFullYear();


// 5. WhatsApp contact

const myWhatsApp = "923XXXXXXXXX";

document.getElementById("whatsapp").href =
    "https://wa.me/" + myWhatsApp;
