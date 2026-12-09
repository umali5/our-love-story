
// =====================================
// OFFICIAL RELATIONSHIP DATE
// November 18, 2023
// =====================================

const startDate = new Date(2023, 10, 18);


// =====================================
// RELATIONSHIP COUNTER
// =====================================

function updateCounter() {

    const today = new Date();

    let years = today.getFullYear() - startDate.getFullYear();
    let months = today.getMonth() - startDate.getMonth();
    let days = today.getDate() - startDate.getDate();

    // Adjust days
    if (days < 0) {

        months--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    // Adjust months
    if (months < 0) {

        years--;
        months += 12;

    }

    // Get HTML elements
    const yearsElement = document.getElementById("years");
    const monthsElement = document.getElementById("months");
    const daysElement = document.getElementById("days");

    // Check if elements exist
    if (!yearsElement || !monthsElement || !daysElement) {

        console.error("Counter elements not found!");
        return;

    }

    // Display counter
    yearsElement.textContent = years;
    monthsElement.textContent = months;
    daysElement.textContent = days;

    console.log(
        `Together for ${years} years, ${months} months, ${days} days`
    );

}


// =====================================
// INITIALIZE COUNTER
// =====================================

function initializeCounter() {

    updateCounter();

    // Update every minute
    setInterval(updateCounter, 60000);

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeCounter
    );

} else {

    initializeCounter();

}


// =====================================
// OPEN OUR STORY BUTTON
// =====================================

function openStory() {

    const storySection = document.getElementById("our-story");

    if (storySection) {

        storySection.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================
// REASONS I LOVE YOU
// =====================================

function toggleReason(button) {

    const isActive = button.classList.contains("active");

    // Close all other messages
    document.querySelectorAll(".reason-box").forEach(box => {

        box.classList.remove("active");
        box.setAttribute("aria-expanded", "false");

    });

    // Open selected message
    if (!isActive) {

        button.classList.add("active");
        button.setAttribute("aria-expanded", "true");

    }

}
// BACKGROUND MUSIC

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

function toggleMusic() {

    if (backgroundMusic.paused) {

        backgroundMusic.play();

        musicButton.innerHTML = "♫ Pause Music";

    } else {

        backgroundMusic.pause();

        musicButton.innerHTML = "♫ Play Music";

    }
}



// LOVE LETTER FUNCTIONALITY
const openLetter = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

openLetter.addEventListener("click", function () {

    letterContent.classList.toggle("show");

    if (letterContent.classList.contains("show")) {
        openLetter.textContent = "Close My Letter ❤️";
    } else {
        openLetter.textContent = "Open My Letter ❤️";
    }

});