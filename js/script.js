// PRIYA'S MAGICAL WORLD

const stars = document.getElementById("stars");

// Create magical stars
for (let i = 0; i < 90; i++) {
  const star = document.createElement("span");

  star.className = "star";
  star.textContent = "✦";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (Math.random() * 10 + 5) + "px";
  star.style.animationDelay = Math.random() * 3 + "s";

  stars.appendChild(star);
}

// Screen navigation
function showScreen(id) {
  const screens = [
    "home",
    "letter",
    "sorting",
    "friendship",
    "final",
    "quizScreen"
  ];

  screens.forEach(screen => {
    document.getElementById(screen)
      .classList.add("hidden");
  });

  const selected = document.getElementById(id);

  selected.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Open acceptance letter
function openLetter() {
  showScreen("letter");
}

// Reveal Gryffindor
function revealHouse() {
  showScreen("sorting");
}

// Open friendship book
function openFriendship() {
  showScreen("friendship");
}

// Final magical surprise
function finalMagic() {
  showScreen("final");

  for (let i = 0; i < 35; i++) {
    const sparkle = document.createElement("div");

    sparkle.textContent = ["✨", "⭐", "💫", "❤️"][
      Math.floor(Math.random() * 4)
    ];

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = "-30px";
    sparkle.style.fontSize = "22px";
    sparkle.style.zIndex = "10";
    sparkle.style.pointerEvents = "none";

    document.body.appendChild(sparkle);

    const duration = 2500 + Math.random() * 2500;

    const animation = sparkle.animate([
      {
        transform: "translateY(0) rotate(0deg)",
        opacity: 1
      },
      {
        transform: `translateY(${window.innerHeight + 80}px) rotate(360deg)`,
        opacity: 0
      }
    ], {
      duration,
      easing: "ease-in"
    });

    animation.onfinish = () => sparkle.remove();
  }
}


const aaravQuestions = [
  { question: "What is Aarav's nickname?", options: ["Aarav", "Aaru", "Aura", "Nova"], answer: "Aarav" },
  { question: "What is Aarav's favourite movie and character?", options: ["Iron Man", "Harry Potter", "Thor", "Batman"], answer: "Harry Potter" },
  { question: "What is Aarav's dream vehicle?", options: ["KTM Duke", "Yamaha R1", "Royal Enfield GT 650", "BMW"], answer: "Royal Enfield GT 650" },
  { question: "What is Aarav's favourite food?", options: ["Pizza", "Burger", "Biriyani", "Fried rice"], answer: "Biriyani" },
  { question: "What are Aarav's favourite colours?", options: ["Red and white", "Black and blue", "Green and yellow", "Pink and purple"], answer: "Black and blue" },
  { question: "What is Aarav's favourite song?", options: ["Rathinamo", "Perfect", "Shape of You", "Arabic Kuthu"], answer: "Rathinamo" },
  { question: "What is Aarav afraid of losing?", options: ["His phone", "His bike", "Priya", "His money"], answer: "Priya" },
  { question: "Which magical world does Aarav love?", options: ["Narnia", "Harry Potter", "The Hobbit", "Marvel"], answer: "Harry Potter" },
  { question: "Which bike is Aarav's dream?", options: ["Royal Enfield GT 650", "Activa", "Jupiter", "Scooty Pep"], answer: "Royal Enfield GT 650" },
  { question: "What is Priya to Aarav?", options: ["A classmate", "A stranger", "The biggest treasure in his life", "A normal acquaintance"], answer: "The biggest treasure in his life" }
];

let aaravCurrentQuestion = 0;
let aaravScore = 0;

function startAaravQuiz() {
  aaravCurrentQuestion = 0;
  aaravScore = 0;
  document.getElementById("quizStart").style.display = "none";
  document.getElementById("quizResult").style.display = "none";
  document.getElementById("quizGame").style.display = "block";
  showAaravQuestion();
}

function showAaravQuestion() {
  const q = aaravQuestions[aaravCurrentQuestion];

  document.getElementById("quizCounter").textContent =
    `Question ${aaravCurrentQuestion + 1} of 10`;

  document.getElementById("quizScore").textContent =
    `Score: ${aaravScore}`;

  document.getElementById("quizProgressBar").style.width =
    `${(aaravCurrentQuestion + 1) * 10}%`;

  document.getElementById("quizQuestion").textContent = q.question;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("quizNext").style.display = "none";

  const options = document.getElementById("quizOptions");
  options.innerHTML = "";

  q.options.forEach(option => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = option;

    button.onclick = () => {
      document.querySelectorAll(".answer-option").forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === q.answer) {
          btn.classList.add("correct");
        }
      });

      if (option === q.answer) {
        aaravScore++;
        document.getElementById("quizFeedback").textContent = "Correct! ✨";
      } else {
        button.classList.add("wrong");
        document.getElementById("quizFeedback").textContent =
          "Not quite! The answer is " + q.answer;
      }

      document.getElementById("quizScore").textContent =
        `Score: ${aaravScore}`;

      document.getElementById("quizNext").style.display = "block";
    };

    options.appendChild(button);
  });
}

function nextAaravQuestion() {
  aaravCurrentQuestion++;

  if (aaravCurrentQuestion < aaravQuestions.length) {
    showAaravQuestion();
  } else {
    showAaravResult();
  }
}

function showAaravResult() {
  document.getElementById("quizGame").style.display = "none";
  document.getElementById("quizResult").style.display = "block";

  document.getElementById("quizResultTitle").textContent =
    aaravScore === 10 ? "PERFECT! 🦁" : "WELL PLAYED! ✨";

  document.getElementById("quizFinalScore").textContent =
    `Your score: ${aaravScore}/10`;

  document.getElementById("quizResultMessage").textContent =
    "Thanks for taking Aarav's friendship challenge, Priya!";
}

function restartAaravQuiz() {
  startAaravQuiz();
}
function enterMagicalWorld() {
  const intro = document.getElementById("hogwartsIntro");

  intro.classList.add("intro-exit");

  setTimeout(() => {
    intro.style.display = "none";
    showScreen("home");
  }, 1200);
}
