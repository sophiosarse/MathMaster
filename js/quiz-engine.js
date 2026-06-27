let quiz = [];
let quizTopic = "";
let quizTitle = "";
let current = 0;
let score = 0;
let selected = false;

function startQuiz(topic, title, questions) {
    quizTopic = topic;
    quizTitle = title;
    quiz = questions;

    document.getElementById("quizTitle").textContent = title;
    document.getElementById("nextBtn").addEventListener("click", nextQuestion);
    showQuestion();
}

function showQuestion() {
    selected = false;

    const q = quiz[current];
    document.getElementById("quizCounter").textContent = `${current + 1}/10`;
    document.getElementById("quizProgress").style.width = `${(current / quiz.length) * 100}%`;
    document.getElementById("questionText").textContent = q.question;
    document.getElementById("resultBox").innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";

    document.getElementById("options").innerHTML = q.options.map((option, index) => {
        return `<button class="option" onclick="selectAnswer(${index})">${option}</button>`;
    }).join("");
}

function selectAnswer(index) {
    if (selected) return;
    selected = true;

    const q = quiz[current];
    const buttons = document.querySelectorAll(".option");

    buttons.forEach((btn, i) => {
        if (i === q.answer) btn.classList.add("correct");
        if (i === index && i !== q.answer) btn.classList.add("wrong");
    });

    if (index === q.answer) {
        score++;
        addXP(10);
    }

    document.getElementById("nextBtn").style.display = "inline-flex";
}

function nextQuestion() {
    if (!selected) return;

    current++;

    if (current < quiz.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    const percent = Math.round((score / quiz.length) * 100);
    let bonus = 0;

    if (score === quiz.length) {
        bonus = 50;
        addXP(50);
    }

    const state = getState();
    state.quizResults[quizTopic] = {
        score,
        percent,
        date: new Date().toISOString()
    };
    saveState(state);

    document.querySelector(".quiz-card").innerHTML = `
    <div class="result-box">
      <h1>${quizTitle} დასრულდა</h1>
      <div class="result-score">${percent}%</div>
      <p>შენ სწორად უპასუხე ${score} კითხვას 10-დან.</p>
      <p>მიღებული XP: ${score * 10}${bonus ? " + 50 ბონუსი სრულყოფილი შედეგისთვის" : ""}</p>
      <div class="actions" style="justify-content:center">
        <a class="btn primary" href="../index.html">მთავარზე დაბრუნება</a>
        <button class="btn secondary" onclick="location.reload()">ხელახლა ცდა</button>
      </div>
    </div>
  `;
}