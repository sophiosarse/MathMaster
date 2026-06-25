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

function requireAuth() {
    const user = getUser();

    if (!user) {
        const currentPath = window.location.pathname;
        const isAuthPage = currentPath.includes("login.html") || currentPath.includes("register.html");

        if (!isAuthPage) {
            const prefix = currentPath.includes("/pages/") || currentPath.includes("/quizzes/") ? "../" : "";
            window.location.href = `${prefix}login.html`;
        }

        return null;
    }

    return user;
}

function logout() {
    const prefix = window.location.pathname.includes("/pages/") || window.location.pathname.includes("/quizzes/") ? "../" : "";
    localStorage.removeItem("mathmasterUser");
    localStorage.removeItem("mathmasterToken");
    localStorage.removeItem("mathmasterState");
    window.location.href = `${prefix}login.html`;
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
    return JSON.parse(localStorage.getItem("mathmasterState")) || defaultState();
}

function saveState(state) {
    state.unlocked = achievements.filter(a => a.check(state)).map(a => a.id);
    localStorage.setItem("mathmasterState", JSON.stringify(state));
    syncBackend(state);
}

async function loadProgressFromBackend() {
    const user = getUser();
    if (!user) return;

    try {
        const response = await fetch(`${API_URL}/progress/load/${user.username}`);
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
        console.log("პროგრესის ჩატვირთვა MongoDB-დან ვერ მოხერხდა.");
    }
}

async function syncBackend(state) {
    const user = getUser();
    if (!user) return;

    try {
        await fetch(`${API_URL}/progress/save`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: user.username,
                xp: state.xp,
                completed: state.completed,
                quizResults: state.quizResults,
                unlocked: state.unlocked
            })
        });
    } catch {
        console.log("სერვერი ამჟამად გამორთულია, პროგრესი დროებით ბრაუზერში ინახება.");
    }
}

function addXP(amount) {
    const state = getState();
    state.xp += amount;
    saveState(state);
    renderDashboard();
}

function completeTopic(topic) {
    const state = getState();

    if (!state.completed.includes(topic)) {
        state.completed.push(topic);
        state.xp += 50;
        saveState(state);
        alert(`თემა "${topics[topic]}" დასრულდა! მიიღე +50 XP.`);
    } else {
        alert("ეს თემა უკვე დასრულებულია.");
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

    if (!user || !navLinks || document.getElementById("logoutBtn")) return;

    const userLabel = document.createElement("span");
    userLabel.className = "user-label";
    userLabel.textContent = user.username;

    const logoutBtn = document.createElement("button");
    logoutBtn.id = "logoutBtn";
    logoutBtn.className = "btn secondary nav-btn";
    logoutBtn.textContent = "გასვლა";
    logoutBtn.onclick = logout;

    navLinks.appendChild(userLabel);
    navLinks.appendChild(logoutBtn);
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
        if (state.completed.includes(topic)) card.classList.add("completed");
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
    const user = requireAuth();
    if (!user) return;

    await loadProgressFromBackend();
    renderDashboard();
});