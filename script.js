function showMessage() {
    alert("Welcome to my portfolio website!");
}

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", revealCards);

function revealCards() {
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 100) {
            card.classList.add("show");
        }
    });
}

revealCards();

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        image.classList.toggle("zoom");
    });
});