const sentences = [
    "Hi! My name is Tanay.",
    "The quick brown fox jumps over the lazy dog.",
    "Practice makes a person better every single day.",
    "Coffee helps me think but sleep helps me more.",
    "Small steps every day lead to big results."
];

const testSeconds = 30;

const sentenceBox = document.getElementById("sentence");
const typingInput = document.getElementById("typing-input");
const timeBox = document.getElementById("time");
const wpmBox = document.getElementById("wpm");
const mistakesBox = document.getElementById("mistakes");
const resetBtn = document.getElementById("reset-btn");

let currentSentence = "";
let timeLeft = testSeconds;
let started = false;
let timer = null;
let correctBefore = 0;
let mistakesBefore = 0;

function loadSentence() {
    const index = Math.floor(Math.random() * sentences.length);
    currentSentence = sentences[index];

    let html = "";
    for (let i = 0; i < currentSentence.length; i++) {
        html = html + `<span>${currentSentence[i]}</span>`;
    }

    sentenceBox.innerHTML = html;
    typingInput.maxLength = currentSentence.length;
    paintLetters();
}

function paintLetters() { 
    const typed = typingInput.value;
    const letters = sentenceBox.querySelectorAll("span");
    let mistakes = 0;

    for (let i = 0; i < letters.length; i++) {
        letters[i].classList.remove("correct", "wrong", "current");

        if (i < typed.length) {
            if (typed[i] === currentSentence[i]) {
                letters[i].classList.add("correct");
            } else {
                letters[i].classList.add("wrong");
                mistakes = mistakes + 1;
            }
        } else if (i === typed.length) {
            letters[i].classList.add("current");
        }
    }

    mistakesBox.textContent = mistakesBefore + mistakes;
}

function finishSentence() {
    correctBefore = correctBefore + sentenceBox.querySelectorAll(".correct").length;
    mistakesBefore = mistakesBefore + sentenceBox.querySelectorAll(".wrong").length;
    typingInput.value = "";
    loadSentence();
}

function startTimer() {
    started = true;

    timer = setInterval(function () {
        timeLeft = timeLeft - 1;
        timeBox.textContent = timeLeft;

        if (timeLeft === 0) {
            endTest();
        }
    }, 1000);
}

function endTest() {
    clearInterval(timer);
    typingInput.disabled = true;

    const correctTotal = correctBefore + sentenceBox.querySelectorAll(".correct").length;
    const words = correctTotal / 5;
    const minutes = testSeconds / 60;

    wpmBox.textContent = Math.round(words / minutes);
}

function resetTest() {
    clearInterval(timer);
    started = false;
    timeLeft = testSeconds;
    correctBefore = 0;
    mistakesBefore = 0;

    timeBox.textContent = timeLeft;
    wpmBox.textContent = 0;
    typingInput.value = "";
    typingInput.disabled = false;

    loadSentence();
    typingInput.focus();
}

typingInput.addEventListener("input", function () {
    if (!started) {
        startTimer();
    }

    paintLetters();

    if (typingInput.value.length === currentSentence.length) {
        finishSentence();
    }
});

resetBtn.addEventListener("click", resetTest);

resetTest();