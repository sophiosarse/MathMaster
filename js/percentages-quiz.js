const questions = [

    {
        question: "50% რისი ტოლია?",
        answers: ["0.5", "5", "50", "0.05"],
        correct: 0
    },

    {
        question: "10% 200-ის არის:",
        answers: ["10", "20", "30", "40"],
        correct: 1
    },

    {
        question: "25% 100-ის არის:",
        answers: ["15", "20", "25", "30"],
        correct: 2
    },

    {
        question: "50% 80-ის არის:",
        answers: ["20", "30", "40", "50"],
        correct: 2
    },

    {
        question: "5% 100-ის არის:",
        answers: ["5", "10", "15", "20"],
        correct: 0
    },

    {
        question: "75% 200-ის არის:",
        answers: ["100", "125", "150", "175"],
        correct: 2
    },

    {
        question: "20% 50-ის არის:",
        answers: ["5", "10", "15", "20"],
        correct: 1
    },

    {
        question: "100% რისი ტოლია?",
        answers: ["0", "1", "10", "100"],
        correct: 1
    },

    {
        question: "30% 300-ის არის:",
        answers: ["60", "70", "80", "90"],
        correct: 3
    },

    {
        question: "1% 500-ის არის:",
        answers: ["1", "5", "10", "50"],
        correct: 1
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

    const q = questions[currentQuestion];

    questionElement.textContent =
        q.question;

    answersElement.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");

        button.textContent = answer;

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
        Number(localStorage.getItem("xp")) || 0;

    xp += score * 10;

    localStorage.setItem("xp", xp);

    document.body.innerHTML = `

        <section class="hero">

            <div class="hero-content">

                <h1>🎉 ტესტი დასრულდა</h1>

                <p>
                    შედეგი: ${score}/${questions.length}
                </p>

                <p>
                    მიღებული XP: ${score * 10}
                </p>

                <a href="../index.html"
                   class="hero-btn">

                    მთავარ გვერდზე დაბრუნება

                </a>

            </div>

        </section>

    `;
}

loadQuestion();