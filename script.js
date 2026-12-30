
// Digital Clock Function

function updateClock() {

    const now = new Date();

    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("clock").textContent =
        hours + ":" + minutes + ":" + seconds;

    document.getElementById("date").textContent =
        now.toDateString();
}


// Countdown Timer Function

function updateCountdown() {

    const now = new Date();

    const newYear = new Date("2027-01-01T00:00:00");

    const difference = newYear - now;

    if (difference <= 0) {
        document.querySelector(".countdown-box").innerHTML =
            "<h2>Happy New Year!</h2>";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent =
        String(hours).padStart(2, '0');

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, '0');

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, '0');
}


// Update every second

function updatePage() {
    updateClock();
    updateCountdown();
}

updatePage();

setInterval(updatePage, 1000);
