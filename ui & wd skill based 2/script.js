const questions = [
  {
    question: "What is the capital of India?",
    choices: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
    correct: 1
  },
  {
    question: "Which planet is called the Red Planet?",
    choices: ["Venus", "Jupiter", "Mars", "Mercury"],
    correct: 2
  },
  {
    question: "What is 12 × 8?",
    choices: ["86", "96", "108", "88"],
    correct: 1
  },
  {
    question: "Which language styles web pages?",
    choices: ["HTML", "Java", "CSS", "Python"],
    correct: 2
  },
  {
    question: "How many days are in a leap year?",
    choices: ["364", "365", "366", "367"],
    correct: 2
  }
];

let current = 0;
let score = 0;

const $ = id => document.getElementById(id);

function updateProgress(percent) {
  $("percentage").textContent = percent + "% completed";
  $("bar").style.width = percent + "%";
  $("progress").setAttribute("aria-valuenow", percent);
}

function showQuestion() {
  const q = questions[current];

  $("questionNumber").textContent =
    `Question ${current + 1} of ${questions.length}`;

  updateProgress(Math.round(current / questions.length * 100));

  $("question").textContent = q.question;
  $("answers").replaceChildren();
  $("error").textContent = "";

  q.choices.forEach((choice, index) => {
    const label = document.createElement("label");
    label.className = "answer";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;

    const text = document.createElement("span");
    text.textContent = choice;

    label.append(radio, text);
    $("answers").appendChild(label);
  });

  $("next").textContent =
    current === questions.length - 1
      ? "Finish Quiz"
      : "Next Question";
}

function nextQuestion() {
  const selected =
    document.querySelector('input[name="answer"]:checked');

  if (!selected) {
    $("error").textContent = "Please select an answer first.";
    return;
  }

  if (Number(selected.value) === questions[current].correct) {
    score++;
  }

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  $("quiz").hidden = true;
  $("result").hidden = false;

  updateProgress(100);

  $("score").textContent = `${score} / ${questions.length}`;
  $("message").textContent =
    `You answered ${score} questions correctly.`;
}

function restartQuiz() {
  current = 0;
  score = 0;
  $("result").hidden = true;
  $("quiz").hidden = false;
  showQuestion();
}

$("next").addEventListener("click", nextQuestion);
$("restart").addEventListener("click", restartQuiz);

showQuestion();