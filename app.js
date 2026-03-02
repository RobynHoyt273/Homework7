console.log("Hello World!");

let name = "Robyn Hoyt";
let hasDownloadedResume = false;

function showGreeting(userName) {
    return "Hello, my name is " + userName + "! Welcome to my portfolio!"
}

function getTimeGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
}

function daysUntilDeadline(deadlineDate) {
    const now = new Date();
    const deadline = new Date(deadlineDate);

    const diffMs = deadline - now;
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    return days;
}

document.addEventListener("DOMContentLoaded", function () {
    const greetingElement = document.getElementById("greetingMessage");
    if (greetingElement) {
        const timeGreeting = getTimeGreeting();
        greetingElement.textContent =
            timeGreeting + ", my name is " + name + "! Welcome to my portfolio!";
    }

    const daysLeft = daysUntilDeadline("March 30, 2026");
    console.log("Days remaining:", daysLeft);

    const daysDisplay = document.getElementById("daysRemainingText");
    if (daysDisplay) {
        daysDisplay.textContent = "Days remaining: " + daysLeft;
    }

    const resumeButton = document.getElementById("resumenBtn");
    if (resumeButton) {
        resumeButton.addEventListener("click", function (e) {
            if (hasDownloadedResume) return;

            e.preventDefault();

            setTimeout(function () {
                alert("Your resume is downloaded successfully!");
                hasDownloadedResume = true;

                window.location.href = resumeButton.href;
            }, 2000);
        });
    }
});