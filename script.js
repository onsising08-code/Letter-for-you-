
// CHANGE THIS TO YOUR OWN SECRET WORD
const SECRET_PASSWORD = "0208";

// YOUR SUNO SONG LINK
const SUNO_LINK = "https://suno.com/s/wWaD2b0R4ENGEigs";


// ==============================
// CHECK PASSWORD
// ==============================

function checkPassword() {
    const input = document.getElementById("passwordInput");
    const error = document.getElementById("errorMessage");

    if (input.value.trim().toUpperCase() === SECRET_PASSWORD) {

        document.getElementById("passwordScreen")
            .classList.add("hidden");

        document.getElementById("envelopeScreen")
            .classList.remove("hidden");

        error.textContent = "";

    } else {
        error.textContent = "Oops! Wrong password. ❤️";
        input.value = "";
    }
}


// ALLOW ENTER KEY FOR PASSWORD

document.getElementById("passwordInput")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkPassword();
        }
    });


// ==============================
// OPEN ENVELOPE
// ==============================

function openEnvelope() {

    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    document.getElementById("heartSeal").disabled = true;

    setTimeout(function() {

        document.getElementById("envelopeScreen")
            .classList.add("hidden");

        document.getElementById("letterScreen")
            .classList.remove("hidden");

        window.scrollTo(0, 0);

    }, 1000);
}


// ==============================
// CLOSE LETTER
// ==============================

function closeLetter() {

    document.getElementById("letterScreen")
        .classList.add("hidden");

    document.getElementById("envelopeScreen")
        .classList.remove("hidden");

    const envelope = document.getElementById("envelope");

    envelope.classList.remove("open");

    document.getElementById("heartSeal").disabled = false;

    window.scrollTo(0, 0);
}


// ==============================
// NEXT: OPEN PHOTO GALLERY
// ==============================

function showPhotos() {

    document.getElementById("letterScreen")
        .classList.add("hidden");

    document.getElementById("photoScreen")
        .classList.remove("hidden");

    window.scrollTo(0, 0);
}


// ==============================
// BACK: RETURN TO LETTER
// ==============================

function showLetter() {

    document.getElementById("photoScreen")
        .classList.add("hidden");

    document.getElementById("letterScreen")
        .classList.remove("hidden");

    window.scrollTo(0, 0);
}


// ==============================
// FLOATING VIOLET HEARTS
// ==============================

function createVioletHeart() {

    const letterScreen = document.getElementById("letterScreen");

    // Only show hearts when the letter is open
    if (!letterScreen || letterScreen.classList.contains("hidden")) {
        return;
    }

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const hearts = ["♥", "♡", "💜", "♥", "♡"];

    heart.innerHTML = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (16 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}


// CREATE FLOATING HEARTS EVERY 700ms

setInterval(createVioletHeart, 700);
