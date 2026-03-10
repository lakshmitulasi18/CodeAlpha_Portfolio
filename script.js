// script.js

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // prevent default jump
        const targetID = this.getAttribute('href').substring(1); // remove #
        const targetSection = document.getElementById(targetID);
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 50, // adjust for header height
                behavior: 'smooth'
            });
        }
    });
});

// Optional: Add any future JS functionality here
// e.g., animations, interactive elements, or project popups