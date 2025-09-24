let countdownInterval;
const loginPage = document.getElementById('login-page');
const examPage = document.getElementById('exam-page');
const timerElement = document.getElementById('timer');
const studentNameSpan = document.getElementById('student-name');
const quizForm = document.getElementById('quiz-form');
const resultBox = document.getElementById('result-box');
const scoreSpan = document.getElementById('score');
const errorMessage = document.getElementById('errorMessage');

function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'siswa' && password === '12345') {
        loginPage.style.display = 'none';
        examPage.style.display = 'block';
        studentNameSpan.textContent = username;
        startTimer();
    } else {
        errorMessage.style.display = 'block';
    }
}

function startTimer() {
    let timeLeft = 600; // 10 menit
    countdownInterval = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            alert("Waktu ujian telah habis!");
            submitQuiz();
        }
        timeLeft--;
    }, 1000);
}

function submitQuiz() {
    const answers = {
        q1: 'A',
        q2: 'A'
    };
    
    let score = 0;
    if (quizForm.q1.value === answers.q1) {
        score++;
    }
    if (quizForm.q2.value === answers.q2) {
        score++;
    }

    scoreSpan.textContent = score;
    resultBox.style.display = 'block';
    quizForm.style.display = 'none';
    
    clearInterval(countdownInterval);
}