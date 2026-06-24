const questions = [

    {
        question: "რა არის 25% 200-ის?",
        answers: ["25", "50", "75", "100"],
        correct: 1
    },

    {
        question: "რა არის 1/2 + 1/2 ?",
        answers: ["1", "2", "0.5", "1.5"],
        correct: 0
    },

    {
        question: "რა არის 12 × 5 ?",
        answers: ["50", "55", "60", "65"],
        correct: 2
    },

    {
        question: "რა არის √81 ?",
        answers: ["7", "8", "9", "10"],
        correct: 2
    },

    {
        question: "რა არის 10² ?",
        answers: ["20", "50", "100", "1000"],
        correct: 2
    }

];

let currentQuestion = 0;
let score = 0;

const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const nextBtn =
    document.getElementById("nextBtn");

function loadQuestion() {

    const q =
        questions[currentQuestion];

    questionElement.textContent =
        q.question;

    answersElement.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");

        button.textContent =
            answer;

        button.onclick = () => {

            if(index === q.correct){

                score++;
            }

            document
                .querySelectorAll("#answers button")
                .forEach(btn =>
                    btn.disabled = true);

        };

        answersElement.appendChild(button);

    });

}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if(currentQuestion < questions.length){

        loadQuestion();

    } else {

        finishQuiz();
    }

});

function finishQuiz() {

    let xp =
        localStorage.getItem("xp") || 0;

    xp = Number(xp) + (score * 10);

    localStorage.setItem("xp", xp);

    document.body.innerHTML = `

        <section class="hero">
            <h1>ტესტი დასრულდა 🎉</h1>
            <p>
                ქულა: ${score}/${questions.length}
            </p>
            <p>
                მიღებული XP: ${score * 10}
            </p>

            <a href="../index.html">
                <button class="start-btn">
                    მთავარ გვერდზე დაბრუნება
                </button>
            </a>
        </section>

    `;
}

loadQuestion();