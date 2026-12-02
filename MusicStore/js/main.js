// Image Slider: cycle through popular instruments and update the indicator.
const slider = document.querySelector("#instrument-slider");
const slides = slider.querySelectorAll(".instrument-slide");
const indicators = slider.querySelectorAll(".slide-indicator");
const slideStatus = document.querySelector("#slide-status");
let currentSlide = 0;
let slideTimer;

function changeSlide(index) {
    if (index < 0) {
        index = slides.length - 1;
    } else if (index >= slides.length) {
        index = 0;
    }

    currentSlide = index;
    for (let position = 0; position < slides.length; position++) {
        const isCurrent = position === currentSlide;
        slides[position].classList.toggle("is-hidden", !isCurrent);
        indicators[position].classList.toggle("is-active", isCurrent);
        indicators[position].setAttribute("aria-pressed", isCurrent);
    }

    slideStatus.textContent = (currentSlide + 1) + " of " + slides.length;
}

function previousSlide() {
    changeSlide(currentSlide - 1);
}

function nextSlide() {
    changeSlide(currentSlide + 1);
}

function startSlideshow() {
    stopSlideshow();
    slideTimer = setInterval(nextSlide, 5000);
}

function stopSlideshow() {
    clearInterval(slideTimer);
}

document.querySelector("#slide-previous").addEventListener("click", previousSlide);
document.querySelector("#slide-next").addEventListener("click", nextSlide);

for (let index = 0; index < indicators.length; index++) {
    indicators[index].addEventListener("click", () => changeSlide(index));
}

slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousSlide();
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        nextSlide();
    }
});

slider.addEventListener("mouseenter", stopSlideshow);
slider.addEventListener("mouseleave", startSlideshow);
startSlideshow();

// Instrument Finder: suggest an instrument based on experience and genre.
const finderForm = document.querySelector("#instrument-finder");
const finderLevel = document.querySelector("#finder-level");
const finderGenre = document.querySelector("#finder-genre");
const finderStatus = document.querySelector("#finder-status");
const finderResult = document.querySelector("#finder-result");
const finderPhoto = document.querySelector("#finder-photo");
const finderName = document.querySelector("#finder-name");
const finderReason = document.querySelector("#finder-reason");

function recommendInstrument(level, genre) {
    if (genre === "rock") {
        if (level === "beginner") {
            return { name: "Acoustic Guitar", image: "guitar.jpg", reason: "Start with power chord shapes and strumming without an amplifier." };
        }
        return { name: "Electric Guitar", image: "electric.jpg", reason: "Build on your technique with rock riffs, power chords and different amp sounds." };
    }

    if (genre === "classical") {
        if (level === "beginner") {
            return { name: "Keyboard", image: "keyboard.jpg", reason: "See notes laid out in order as you learn to read and play simple melodies." };
        }
        return { name: "Violin", image: "violin.jpg", reason: "Develop bow control and intonation while exploring classical melodies." };
    }

    if (genre === "pop") {
        if (level === "beginner") {
            return { name: "Ukulele", image: "ukulele.jpg", reason: "A few easy chord shapes are enough to accompany many pop songs." };
        }
        return { name: "Keyboard", image: "keyboard.jpg", reason: "Play a pop melody and its chord accompaniment together." };
    }

    if (level === "advanced") {
        return { name: "Drum Kit", image: "drums.jpg", reason: "Explore jazz ride patterns and practise fills around the band's phrasing." };
    }
    return { name: "Bass Guitar", image: "bass.jpg", reason: "Start with steady quarter notes and work toward a walking bass line." };
}

function findInstrument(event) {
    event.preventDefault();

    if (finderLevel.value === "" || finderGenre.value === "") {
        finderResult.classList.add("is-hidden");
        finderStatus.textContent = "Choose both an experience level and a genre.";
        return;
    }

    const instrument = recommendInstrument(finderLevel.value, finderGenre.value);
    finderName.textContent = instrument.name;
    finderReason.textContent = instrument.reason;
    finderPhoto.src = "img/" + instrument.image;
    finderPhoto.alt = instrument.name;
    finderStatus.textContent = "";
    finderResult.classList.remove("is-hidden");
}

function resetFinder() {
    finderStatus.textContent = "";
    finderResult.classList.add("is-hidden");
}

finderForm.addEventListener("submit", findInstrument);
finderForm.addEventListener("reset", resetFinder);
