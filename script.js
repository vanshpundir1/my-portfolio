function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    // ...email code removed
});

