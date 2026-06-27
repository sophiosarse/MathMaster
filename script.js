const topics = {
    fractions: "წილადები",
    percentages: "პროცენტები",
    algebra: "ალგებრა",
    geometry: "გეომეტრია",
    powers: "ხარისხები",
    roots: "ფესვები"
};

const achievements = [
    { id: "beginner", title: "დამწყები", text: "მიიღე პირველი XP.", check: s => s.xp > 0 },
    { id: "explorer", title: "მათემატიკის მკვლევარი", text: "დაასრულე ორი თემა.", check: s => s.completed.length >= 2 },
    { id: "fractionsMaster", title: "წილადების ოსტატი", text: "დაასრულე წილადების თემა.", check: s => s.completed.includes("fractions") },
    { id: "percentagesMaster", title: "პროცენტების ოსტატი", text: "დაასრულე პროცენტების თემა.", check: s => s.completed.includes("percentages") },
    { id: "algebraMaster", title: "ალგებრის ოსტატი", text: "დაასრულე ალგებრის თემა.", check: s => s.completed.includes("algebra") },
    { id: "champion", title: "ჩემპიონი", text: "დაასრულე ყველა თემა.", check: s => s.completed.length === 6 }
];

const API_URL = "http://localhost:5000/api";

function getUser() {
    return JSON.parse(localStorage.getItem("mathmasterUser"));
}

function getRegisterPath() {
    const path = window.location.pathname;
    return path.includes("/pages/") || path.includes("/quizzes/") ? "../register.html" : "register.html";
}

function getLoginPath() {
    const path = window.location.pathname;
    return path.includes("/pages/") || path.includes("/quizzes/") ? "../login.html" : "login.html";
}

function redirectToRegister() {
    window.location.href = getRegisterPath();
}

function isProtectedPage() {
    const path = window.location.pathname;
    return path.includes("/pages/") || path.includes("/quizzes/");
}

function protectLessonsAndQuizzes() {
    if (isProtectedPage() && !getUser()) {
        redirectToRegister();
    }
}

function logout() {
    localStorage.removeItem("mathmasterUser");
    localStorage.removeItem("mathmasterToken");
    localStorage.removeItem("mathmasterState");
    window.location.href = getLoginPath();
}

function defaultState() {
    return {
        xp: 0,
        completed: [],
        quizResults: {},
        unlocked: []
    };
}

function getState() {
    if (!getUser()) return defaultState();
    return JSON.parse(localStorage.getItem("mathmasterState")) || defaultState();
}

function saveState(state) {
    if (!getUser()) {
        redirectToRegister();
        return;
    }

    state.unlocked = achievements.filter(a => a.check(state)).map(a => a.id);
    localStorage.setItem("mathmasterState", JSON.stringify(state));
    syncBackend(state);
}

async function loadProgressFromBackend() {
    const user = getUser();
    const token = localStorage.getItem("mathmasterToken");

    if (!user || !token) {
        localStorage.removeItem("mathmasterState");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/progress/load`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            logout();
            return;
        }

        const data = await response.json();

        if (data.progress) {
            const state = {
                xp: data.progress.xp || 0,
                completed: data.progress.completed || [],
                quizResults: data.progress.quizResults || {},
                unlocked: data.achievement?.unlocked || []
            };

            state.unlocked = achievements.filter(a => a.check(state)).map(a => a.id);
            localStorage.setItem("mathmasterState", JSON.stringify(state));
        }
    } catch {
        console.log("პროგრესის ჩატვირთვა ვერ მოხერხდა.");
    }
}

async function syncBackend(state) {
    const token = localStorage.getItem("mathmasterToken");

    if (!getUser() || !token) {
        redirectToRegister();
        return;
    }

    try {
        const response = await fetch(`${API_URL}/progress/save`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                xp: state.xp,
                completed: state.completed,
                quizResults: state.quizResults,
                unlocked: state.unlocked
            })
        });

        if (response.status === 401) {
            logout();
        }
    } catch {
        console.log("პროგრესის შენახვა ვერ მოხერხდა.");
    }
}

function addXP(amount) {
    if (!getUser()) {
        redirectToRegister();
        return;
    }

    const state = getState();
    state.xp += amount;
    saveState(state);
    renderDashboard();
}

function completeTopic(topic) {
    if (!getUser()) {
        redirectToRegister();
        return;
    }

    const state = getState();

    if (!state.completed.includes(topic)) {
        state.completed.push(topic);
        state.xp += 50;
        saveState(state);
    }

    renderDashboard();
}

function getLevel(xp) {
    if (xp >= 1000) return 5;
    if (xp >= 500) return 4;
    if (xp >= 250) return 3;
    if (xp >= 100) return 2;
    return 1;
}

function renderUserPanel() {
    const user = getUser();
    const navLinks = document.querySelector(".nav-links");
    const authButtons = document.querySelectorAll(".guest-auth");

    if (!navLinks) return;

    if (!user) {
        authButtons.forEach(button => {
            button.style.display = "inline-flex";
        });
        return;
    }

    authButtons.forEach(button => {
        button.style.display = "none";
    });

    if (document.getElementById("logoutBtn")) return;

    const userLabel = document.createElement("span");
    userLabel.className = "user-label";
    userLabel.textContent = user.name || user.email;

    const logoutBtn = document.createElement("button");
    logoutBtn.id = "logoutBtn";
    logoutBtn.className = "btn secondary nav-btn";
    logoutBtn.textContent = "გასვლა";
    logoutBtn.onclick = logout;

    navLinks.appendChild(userLabel);
    navLinks.appendChild(logoutBtn);
}

function protectTopicCards() {
    document.querySelectorAll(".topic-card").forEach(card => {
        card.addEventListener("click", event => {
            if (!getUser()) {
                event.preventDefault();
                redirectToRegister();
            }
        });
    });
}

function renderDashboard() {
    const state = getState();
    const completedCount = state.completed.length;
    const percent = Math.round((completedCount / 6) * 100);

    setText("xpValue", state.xp);
    setText("levelValue", getLevel(state.xp));
    setText("completedValue", completedCount);
    setText("progressPercent", `${percent}%`);

    const fill = document.getElementById("progressFill");
    if (fill) fill.style.width = `${percent}%`;

    document.querySelectorAll(".topic-card").forEach(card => {
        const topic = card.dataset.topic;
        if (state.completed.includes(topic)) {
            card.classList.add("completed");
        }
    });

    renderAchievements(state);
    renderUserPanel();
}

function renderAchievements(state) {
    const list = document.getElementById("achievementList");
    if (!list) return;

    list.innerHTML = achievements.map(a => {
        const open = state.unlocked.includes(a.id);

        return `
      <article class="achievement-card ${open ? "" : "locked"}">
        <strong>${open ? "🏆 " : "🔒 "}${a.title}</strong>
        <span>${a.text}</span>
      </article>
    `;
    }).join("");
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

document.addEventListener("DOMContentLoaded", async () => {
    protectLessonsAndQuizzes();
    protectTopicCards();

    if (getUser()) {
        await loadProgressFromBackend();
    }

    renderDashboard();
});