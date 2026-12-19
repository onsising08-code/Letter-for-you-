
// CHANGE THIS TO YOUR OWN SECRET WORD
const SECRET_PASSWORD = "18262008";

// YOUR SUNO SONG LINK
const SUNO_LINK = "https://suno.com/s/wWaD2b0R4ENGEigs";

// CHECK PASSWORD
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
        error.textContent = "Oops! That's not the secret word. ❤️";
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

// OPEN ENVELOPE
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

// PLAY YOUR SUNO SONG


// CLOSE LETTER
function closeLetter() {
    document.getElementById("letterScreen")
        .classList.add("hidden");

    document.getElementById("envelopeScreen")
        .classList.remove("hidden");

    const envelope = document.getElementById("envelope");

    envelope.classList.remove("open");

    document.getElementById("heartSeal").disabled = false;
}
