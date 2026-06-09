const questions = [
  { q: "What comes next? 2, 4, 8, 16", a: ["24", "32", "30"], c: 1 },
  { q: "Which number is odd?", a: ["12", "18", "25"], c: 2 },
  { q: "Find the pattern: 3, 6, 9, ?", a: ["11", "12", "15"], c: 1 },
  { q: "If all cats are animals, are all animals cats?", a: ["Yes", "No"], c: 1 },
  { q: "What comes next? 1, 4, 9, 16", a: ["20", "25", "30"], c: 1 },
  { q: "Which shape has the most sides?", a: ["Triangle", "Hexagon", "Square"], c: 1 },
  { q: "5 workers finish in 10 days. How long for 10 workers?", a: ["5", "10", "20"], c: 0 },
  { q: "A is to Z as 1 is to?", a: ["26", "25", "27"], c: 0 },
  { q: "Complete: 2, 6, 12, 20, ?", a: ["30", "28", "32"], c: 1 },
  { q: "If today is Monday, what day after 17 days?", a: ["Tuesday", "Wednesday", "Thursday"], c: 1 }
];

/* ================= QUESTION PAGE ================= */
if (document.getElementById("questionText")) {

  // مسح أي نتيجة قديمة
  localStorage.removeItem("score");

  let current = 0;
  let answers = new Array(questions.length).fill(null);

  function loadQuestion() {
    const q = questions[current];

    document.getElementById("questionCounter").innerText =
      `Question ${current + 1} of ${questions.length}`;

    document.getElementById("questionText").innerText = q.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.a.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.innerText = text;

      if (answers[current] === i) btn.classList.add("selected");

      btn.onclick = () => {
        answers[current] = i;
        loadQuestion();
      };

      answersDiv.appendChild(btn);
    });

    document.getElementById("progressBar").style.width =
      ((current + 1) / questions.length) * 100 + "%";
  }

  window.nextQuestion = function () {
    if (answers[current] === null) {
      alert("Please select an answer first.");
      return;
    }

    if (current < questions.length - 1) {
      current++;
      loadQuestion();
    } else {
      calculateResult();
    }
  };

  window.prevQuestion = function () {
    if (current > 0) {
      current--;
      loadQuestion();
    }
  };

  function calculateResult() {
    let correct = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.c) correct++;
    });

    const percent = Math.round((correct / questions.length) * 100);
    localStorage.setItem("score", percent);
    window.location.href = "result.html";
  }

  loadQuestion();
}

/* ================= RESULT PAGE ================= */
if (document.getElementById("scoreCircle")) {

  const score = localStorage.getItem("score");

  if (score === null) {
    window.location.href = "index.html";
  }

  const percent = Number(score);
  document.getElementById("scoreCircle").innerText = percent + "%";

  let level = "";
  let desc = "";

  if (percent <= 30) {
    level = "Low Intelligence";
    desc = "You may need to improve logical thinking skills.";
  } else if (percent <= 50) {
    level = "Below Average Intelligence";
    desc = "Basic reasoning skills with room for growth.";
  } else if (percent <= 60) {
    level = "Average Intelligence";
    desc = "You show normal logical thinking ability.";
  } else if (percent <= 80) {
    level = "Above Average Intelligence";
    desc = "Strong reasoning and problem-solving skills.";
  } else {
    level = "High Intelligence";
    desc = "Excellent analytical and logical ability.";
  }

  document.getElementById("level").innerText = level;
  document.getElementById("description").innerText = desc;
}

/* ================= SHARE ================= */
function shareResult() {
  const score = localStorage.getItem("score");
  const text = `I scored ${score}% on this Intelligence Test. Can you beat me?`;

  if (navigator.share) {
    navigator.share({ text });
  } else {
    navigator.clipboard.writeText(text);
    alert("Result copied to clipboard!");
  }
}