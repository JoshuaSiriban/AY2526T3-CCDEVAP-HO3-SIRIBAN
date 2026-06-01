let num1, num2, operator, correctAnswer;
let score = 0;

const operators = ["+", "-", "*"];

function generateQuestion() {
  num1 = Math.floor(Math.random() * 11);
  num2 = Math.floor(Math.random() * 11);

  operator = operators[Math.floor(Math.random() * operators.length)];

  if (operator === "+") {
    correctAnswer = num1 + num2;
  } else if (operator === "-") {
    correctAnswer = num1 - num2;
  } else if (operator === "*") {
    correctAnswer = num1 * num2;
  }

  if (correctAnswer < 0) {
    correctAnswer *= -1;
  }

  document.getElementById("question").textContent = num1 + " " + operator + " " + num2;
  document.getElementById("answer").value = "";
}

function checkAnswer() {
  const UserAnswer = Number(document.getElementById("answer").value);
  const ActualCorrectAnswer = correctAnswer;

  generateQuestion();

  const message = document.getElementById("message");

  if (UserAnswer === ActualCorrectAnswer) {
    score++;
    document.getElementById("score").textContent = score;
    message.style.color = "green";
    message.textContent = "Correct!";

    if (score >= 5) {
      document.getElementById("div-questions").style.display = "none";
      document.getElementById("div-success").style.display = "block";
    }
  } else {
    message.style.color = "red";
    message.textContent = "Wrong! Correct answer was " + ActualCorrectAnswer;
  }
}

function playAgain() {
  score = 0;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "";
  document.getElementById("div-success").style.display = "none";
  document.getElementById("div-questions").style.display = "block";
  generateQuestion();
}

generateQuestion();