// ===============================
// Fashion IQ - Main JavaScript
// ===============================

// Welcome message
console.log("Welcome to Fashion IQ 🚀");

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Button click effects
const getStartedBtn = document.querySelector(".primary-btn");
const exploreBtn = document.querySelector(".secondary-btn");

if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
        alert("🚀 Welcome to Fashion IQ!\nAI recommendations coming soon.");
    });
}

if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        alert("✨ Explore the latest fashion trends!");
    });
}