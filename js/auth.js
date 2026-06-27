const API_URL = "http://localhost:5000/api";

function showAuthMessage(text, type = "error") {
    const box = document.getElementById("authMessage");
    if (!box) return;

    box.className = type === "success" ? "auth-message success" : "auth-message error";
    box.textContent = text;
}

function saveUserSession(data) {
    localStorage.setItem("mathmasterUser", JSON.stringify(data.user));
    localStorage.setItem("mathmasterToken", data.token);
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("mathmasterUser"));
}

function logout() {
    localStorage.removeItem("mathmasterUser");
    localStorage.removeItem("mathmasterToken");
    localStorage.removeItem("mathmasterState");
    window.location.href = "login.html";
}

async function registerUser(name, email, password) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "რეგისტრაცია ვერ მოხერხდა");
    }

    return data;
}

async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "შესვლა ვერ მოხერხდა");
    }

    return data;
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", async event => {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;

        try {
            const data = await registerUser(name, email, password);
            saveUserSession(data);
            showAuthMessage("რეგისტრაცია წარმატებულია!", "success");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 700);
        } catch (error) {
            showAuthMessage(error.message);
        }
    });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async event => {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        try {
            const data = await loginUser(email, password);
            saveUserSession(data);
            showAuthMessage("შესვლა წარმატებულია!", "success");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 700);
        } catch (error) {
            showAuthMessage(error.message);
        }
    });
}