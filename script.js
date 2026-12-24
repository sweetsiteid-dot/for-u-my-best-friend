
/* =========================================
   ORDER 001
   A DELICATE FRIENDSHIP LETTER
   FROM KYOKO WITH LOVE
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");

const heartsContainer = document.querySelector(".hearts");


/* =========================================
   OPENING ANIMATION
========================================= */

openBtn.addEventListener("click", async () => {

    // Play background music
    music.volume = 0.5;

    try {
        await music.play();
        updateMusicButton();
    } catch (error) {
        console.log("Music playback needs user interaction.");
    }

    // Falling decorations
    createFallingDecorations(70);

    // Opening transition
    opening.style.transition = "opacity 1.2s ease";
    opening.style.opacity = "0";

    setTimeout(() => {

        opening.style.display = "none";

        mainContent.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        // Reveal animation
        revealElements();

    }, 1200);

});


/* =========================================
   FALLING DECORATIONS
========================================= */

function createFallingDecorations(total) {

    const decorations = [
        "✿",
        "✧",
        "♡",
        "❀",
        "🍂",
        "✦",
        "🤎"
    ];

    for (let i = 0; i < total; i++) {

        const item = document.createElement("div");

        item.classList.add("falling");

        item.innerHTML =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.fontSize =
            Math.random() * 18 + 12 + "px";

        item.style.color = [
            "#e8d3b3",
            "#c5a47e",
            "#a98661",
            "#f4e8d5"
        ][Math.floor(Math.random() * 4)];

        item.style.animationDuration =
            Math.random() * 3 + 3 + "s";

        item.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 7000);

    }

}


/* =========================================
   MEMORY BUTTON
========================================= */

memoryBtn.addEventListener("click", () => {

    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });

});


/* =========================================
   MUSIC CONTROL
========================================= */

function updateMusicButton() {

    if (!musicBtn) return;

    musicBtn.innerHTML = music.paused
        ? "♫ Play Music"
        : "♫ Pause Music";

}

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

        } catch (error) {

            console.log("Unable to play music.", error);

        }

    } else {

        music.pause();

    }

    updateMusicButton();

});

music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);


/* =========================================
   FLOATING DECORATIONS
========================================= */

function createFloatingDecoration() {

    if (!heartsContainer) return;

    const decoration = document.createElement("div");

    decoration.classList.add("heart");

    const icons = [
        "✿",
        "♡",
        "✧",
        "❀",
        "✦"
    ];

    decoration.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

    decoration.style.left =
        Math.random() * 100 + "%";

    decoration.style.fontSize =
        Math.random() * 16 + 12 + "px";

    decoration.style.animationDuration =
        Math.random() * 6 + 9 + "s";

    decoration.style.animationDelay =
        Math.random() * 2 + "s";

    heartsContainer.appendChild(decoration);

    setTimeout(() => {
        decoration.remove();
    }, 17000);

}

setInterval(createFloatingDecoration, 1200);


/* =========================================
   SCROLL REVEAL
========================================= */

function revealElements() {

    const elements = document.querySelectorAll(
        ".section-heading, .photo-item, .letter-box, .friends-card, .ending-section"
    );

    elements.forEach((element) => {

        element.classList.add("reveal");

    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elements.forEach((element) => {

        observer.observe(element);

    });

}


/* =========================================
   PHOTO LIGHTBOX
========================================= */

const photoImages = document.querySelectorAll(".photo-item img");

const lightbox = document.createElement("div");

lightbox.classList.add("lightbox");

lightbox.innerHTML = `
    <div class="lightbox-close">×</div>
    <img src="" alt="Memory">
    <p class="lightbox-caption">
        A little piece of our story ♡
    </p>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const lightboxClose = lightbox.querySelector(".lightbox-close");

photoImages.forEach((img) => {

    img.style.cursor = "pointer";

    img.addEventListener("click", () => {

        lightboxImage.src = img.src;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


/* =========================================
   INITIALIZATION
========================================= */

music.volume = 0.5;

updateMusicButton();

console.log(
    "ORDER 001 — A Delicate Friendship Letter loaded successfully ♡"
);
