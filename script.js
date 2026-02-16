const questions = [
  {
    text: "Who ended the relationship?",
    options: [
      "She ended suddenly during emotional argument",
      "Mutual but mostly her decision",
      "I ended it impulsively",
      "She left for another serious relationship",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "Current communication status?",
    options: [
      "Not blocked, just distant",
      "Blocked recently (within 30 days)",
      "Blocked but sometimes unblocks",
      "Blocked everywhere for 4+ months",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "Is she in a new relationship?",
    options: ["No", "Not sure", "Casual talking", "Committed relationship"],
    scores: [3, 2, 1, 0],
  },
  {
    text: "Length of relationship?",
    options: ["1+ year", "6–12 months", "3–6 months", "Less than 3 months"],
    scores: [3, 2, 1, 0],
  },
  {
    text: "Your behavior after breakup?",
    options: [
      "Maintained calm no contact",
      "Contacted few times",
      "Begged emotionally",
      "Public drama or harassment",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "Did she unblock you?",
    options: ["Yes multiple times", "Once", "No", "Changed number completely"],
    scores: [3, 2, 1, 0],
  },
  {
    text: "Time since breakup?",
    options: [
      "Less than 1 month",
      "1–3 months",
      "3–6 months",
      "More than 6 months",
    ],
    scores: [3, 2, 1, 0],
  },
];

let currentQuestion = 0;
let answers = new Array(questions.length).fill(null);

const quizContainer = document.getElementById("quizContainer");
const progressFill = document.getElementById("progressFill");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderQuestion() {
  const q = questions[currentQuestion];

  quizContainer.innerHTML = `
<div class="question">${q.text}</div>
${q.options.map((opt, i) => `<div class="option" data-index="${i}">${opt}</div>`).join("")}
`;

  updateProgress();
  updateNav();

  document.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", () => {
      document
        .querySelectorAll(".option")
        .forEach((o) => o.classList.remove("selected"));
      option.classList.add("selected");
      answers[currentQuestion] = q.scores[option.dataset.index];
    });
  });
}

function updateProgress() {
  progressFill.style.width = (currentQuestion / questions.length) * 100 + "%";
}

function updateNav() {
  prevBtn.disabled = currentQuestion === 0;
}

prevBtn.addEventListener("click", () => {
  currentQuestion--;
  renderQuestion();
});

nextBtn.addEventListener("click", () => {
  if (answers[currentQuestion] === null) return;

  if (currentQuestion === questions.length - 1) {
    showResults();
    return;
  }

  currentQuestion++;
  renderQuestion();
});

function showResults() {
  const total = answers.reduce((a, b) => a + (b || 0), 0);
  const lastAnswerScore = answers[6];

  let title, message, buttonHTML;

  if (lastAnswerScore === 0) {
    title = "Emotional Reset Phase";
    message =
      "Since it has been more than 6 months, focus on rebuilding and moving forward.";
    buttonHTML = `<button class="cta-button" onclick="location.reload()">Focus On Moving Forward</button>`;
  } else if (total >= 9) {
    title = "Recovery Possible";
    message =
      "Your situation shows recovery potential with the right structured strategy.";
    buttonHTML = `<button class="cta-button" onclick="window.location.href='https://superprofile.bio/course/4e529f28-e9a2-4f5b-8abe-2ee53b32f168'">Access Full Strategy Blueprint</button>`;
  } else {
    title = "Low Recovery Probability";
    message =
      "Right now reconnection is not advised. Focus on emotional rebuilding first.";
    buttonHTML = `<button class="cta-button" onclick="location.reload()">Focus On Self Reset</button>`;
  }

  quizContainer.innerHTML = `
<div class="result">
<div class="score">${total}/21</div>
<h2>${title}</h2>
<p>${message}</p>
${buttonHTML}
</div>
`;

  document.querySelector(".nav-buttons").style.display = "none";
  progressFill.style.width = "100%";
}

renderQuestion();
