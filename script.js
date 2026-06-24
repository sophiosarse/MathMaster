let xp = Number(localStorage.getItem("xp")) || 0;
let completedTopics = Number(localStorage.getItem("completedTopics")) || 0;

function calculateLevel() {
    if (xp >= 1000) return 5;
    if (xp >= 500) return 4;
    if (xp >= 250) return 3;
    if (xp >= 100) return 2;
    return 1;
}

function updateStats() {

    const xpElement = document.getElementById("xp-value");
    const levelElement = document.getElementById("level-value");
    const completedElement = document.getElementById("completed-topics");
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");

    if (xpElement) {
        xpElement.textContent = xp;
    }

    if (levelElement) {
        levelElement.textContent = calculateLevel();
    }

    if (completedElement) {
        completedElement.textContent = completedTopics;
    }

    const progress = Math.min(
        (completedTopics / 6) * 100,
        100
    );

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

    if (progressText) {
        progressText.textContent =
            Math.round(progress) + "%";
    }
}

function completeTopic() {

    xp += 50;
    completedTopics++;

    localStorage.setItem("xp", xp);
    localStorage.setItem(
        "completedTopics",
        completedTopics
    );

    updateStats();

    alert("🎉 +50 XP მიღებულია!");
}

document.addEventListener("DOMContentLoaded", () => {
    updateStats();
});