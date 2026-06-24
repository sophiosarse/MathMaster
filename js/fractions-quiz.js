const questions = [

    {
        question: "1/2 ნიშნავს:",
        answers: ["ნახევარს", "მეოთხედს", "მთელს", "მესამედს"],
        correct: 0
    },

    {
        question: "1/4 + 1/4 = ?",
        answers: ["1/2", "1/4", "3/4", "1"],
        correct: 0
    },

    {
        question: "2/4 გამარტივებული სახით არის:",
        answers: ["1/2", "1/4", "2", "3/4"],
        correct: 0
    },

    {
        question: "3/4 - 1/4 = ?",
        answers: ["1/4", "2/4", "3/4", "1"],
        correct: 1
    },

    {
        question: "1/2 + 1/2 = ?",
        answers: ["1", "2", "1/2", "3/2"],
        correct: 0
    },

    {
        question: "რომელია ყველაზე დიდი?",
        answers: ["1/2", "1/3", "1/4", "1/5"],
        correct: 0
    },

    {
        question: "1/3 + 1/3 = ?",
        answers: ["1/3", "2/3", "3/3", "1/6"],
        correct: 1
    },

    {
        question: "4/4 უდრის:",
        answers: ["0", "1", "2", "4"],
        correct: 1
    },

    {
        question: "1/5 ნიშნავს:",
        answers: ["ერთ მეხუთედს", "ერთ მეორეს", "ერთ მეოთხედს", "მთელს"],
        correct: 0
    },

    {
        question: "2/3 + 1/3 = ?",
        answers: ["1", "2/3", "3/4", "1/3"],
        correct: 0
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