console.log("✅ script.js chargé");

let currentQuestionIndex = 0;
let score = 0;
let timer;

const clickSound = new Audio('sounds/click.mp3');
const correctSound = new Audio('sounds/correct.mp3');
const wrongSound = new Audio('sounds/wrong.mp3');
const endSound = new Audio('sounds/end.mp3');

const questions = [
  {
    question: "Quel est le symbole chimique du tungstène ?",
    answers: ["Tu", "Th", "W", "Tg"],
    correct: 2,
  },
  {
    question: "Quelle est la capitale de la Mongolie ?",
    answers: ["Astana", "Oulan-Bator", "Tachkent", "Bishkek"],
    correct: 1,
  },
  {
    question: "Combien de bits contient une adresse IPv6 ?",
    answers: ["32", "64", "128", "256"],
    correct: 2,
  },
  {
    question: "Quel philosophe a dit : 'Je pense donc je suis' ?",
    answers: ["Socrate", "Nietzsche", "Descartes", "Platon"],
    correct: 2,
  }
];

function startGame() {
  const name = document.getElementById("player-name").value.trim();
  if (name === "") {
    alert("Entre ton prénom !");
    return;
  }
  document.getElementById("player-display").innerText = "👤 " + name;
  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("question-container").classList.remove("hidden");
  currentQuestionIndex = 0;
  score = 0;
  startTimer();
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestionIndex];
  document.getElementById("question").innerText = q.question;
  const buttons = document.getElementById("answer-buttons");
  buttons.innerHTML = "";

  q.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.innerText = answer;
    btn.onclick = () => selectAnswer(i);
    buttons.appendChild(btn);
  });
}

function selectAnswer(index) {
  const correct = questions[currentQuestionIndex].correct;
  const buttons = document.querySelectorAll("#answer-buttons button");

  clearInterval(timer);
  clickSound.play();

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) {
      btn.style.backgroundColor = "#9ACD32"; // Vert clair pour bonne réponse
    }
    if (i === index && i !== correct) {
      btn.style.backgroundColor = "#FF6B6B"; // Rouge pour mauvaise réponse
    }
  });

  if (index === correct) {
    correctSound.play();
    score++;
    setTimeout(() => {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        startTimer();
        showQuestion();
      } else {
        showResult(false);
      }
    }, 1000);
  } else {
    wrongSound.play();
    setTimeout(() => {
      showResult(true);
    }, 1000);
  }
}

function startTimer() {
  let timeLeft = 30;
  const timerElement = document.getElementById("timer");
  timerElement.innerText = `⏱️ ${timeLeft}s`;

  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerText = `⏱️ ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      showResult(true);
    }
  }, 1000);
}

function showResult(failed) {
  endSound.play();
  document.getElementById("question-container").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  const text = document.getElementById("score-text");

  if (failed) {
    text.innerText = `Tu t'es trompé ! Score : ${score} / ${questions.length}`;
  } else {
    text.innerText = `Bravo ! Tu as réussi ${score} / ${questions.length} 🔥`;
  }
}
