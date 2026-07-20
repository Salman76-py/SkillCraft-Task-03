const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCount = document.getElementById("question-count");
const question = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const timer = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

const scoreText = document.getElementById("score");
const message = document.getElementById("message");

let currentQuestion = 0;
let score = 0;
let selectedButton = null;
let timeLeft = 15;
let interval;

// Start Quiz
startBtn.onclick = () => {
    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    currentQuestion = 0;
    score = 0;

    loadQuestion();
};

// Restart Quiz
restartBtn.onclick = () => {
    startBtn.click();
};

// Load Question
function loadQuestion(){

    clearInterval(interval);

    selectedButton = null;

    nextBtn.disabled = false;

    answerButtons.innerHTML = "";

    let q = questions[currentQuestion];

    questionCount.innerHTML =
        `Question ${currentQuestion+1} / ${questions.length}`;

    progressBar.style.width =
        ((currentQuestion+1)/questions.length)*100+"%";

    question.innerHTML = q.question;

    q.answers.forEach(ans=>{

        const btn = document.createElement("button");

        btn.innerHTML = ans.text;

        btn.className = "answer-btn";

        btn.dataset.correct = ans.correct;

        btn.onclick = ()=>select(btn);

        answerButtons.appendChild(btn);

    });

    startTimer();

}

// Select Answer
function select(btn){

    Array.from(answerButtons.children).forEach(b=>{

        b.classList.remove("selected");

    });

    btn.classList.add("selected");

    selectedButton = btn;

}

// Timer
function startTimer(){

    timeLeft = 15;

    timer.innerHTML = timeLeft;

    interval = setInterval(()=>{

        timeLeft--;

        timer.innerHTML = timeLeft;

        if(timeLeft==0){

            clearInterval(interval);

            submitAnswer();

        }

    },1000);

}

// Next Button
nextBtn.onclick=()=>{

    submitAnswer();

};

// Submit Answer
function submitAnswer(){

    clearInterval(interval);

    Array.from(answerButtons.children).forEach(btn=>{

        btn.disabled=true;

    });

    if(selectedButton){

        if(selectedButton.dataset.correct=="true"){

            selectedButton.classList.add("correct");

            score++;

        }
        else{

            selectedButton.classList.add("wrong");

        }

    }

    Array.from(answerButtons.children).forEach(btn=>{

        if(btn.dataset.correct=="true"){

            btn.classList.add("correct");

        }

    });

    nextBtn.disabled=true;

    setTimeout(()=>{

        currentQuestion++;

        if(currentQuestion<questions.length){

            loadQuestion();

        }

        else{

            showResult();

        }

    },1000);

}

// Show Result
function showResult(){

    quizScreen.classList.add("hide");

    resultScreen.classList.remove("hide");

    let percent=Math.round((score/questions.length)*100);

    scoreText.innerHTML=`${score} / ${questions.length}`;

    if(percent>=80){

        message.innerHTML="🏆 Excellent!";

    }

    else if(percent>=60){

        message.innerHTML="👍 Good Job!";

    }

    else{

        message.innerHTML="📚 Keep Practicing!";

    }

}