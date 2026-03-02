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
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM loaded");

    const greetingElement = document.getElementById("greetingMessage");
    if (greetingElement) {
        greetingElement.textContent =
            `${getTimeGreeting()}, my name is ${name}! Welcome to my portfolio!`;
    }

    const daysLeft = daysUntilDeadline("March 30, 2026");
    console.log("Days remaining:", daysLeft);

    const daysDisplay = document.getElementById("daysRemainingText");
    if (daysDisplay) {
        daysDisplay.textContent = "Days remaining: " + daysLeft;
    }

    const resumeButton = document.getElementById("resumeBtn");
    if (!resumeButton) {
        console.log("resumeBtn not found!");
        return;
    }
        
    resumeButton.addEventListener("click", function (e) {
        if (hasDownloadedResume) return;

        e.preventDefault();

        setTimeout(function () {
            alert("Your resume is downloaded successfully!");
            hasDownloadedResume = true;

            const a = document.createElement("a");
            a.href = resumeButton.href;
            a.setAttribute("download", "");
            document.body.appendChild(a);
            a.click();
            a.remove();
            }, 2000);
        });
    });