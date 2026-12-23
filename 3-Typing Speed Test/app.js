const sentences = [
    "Hi! My name is Tanay.",
    "The quick brown fox jumps over the lazy dog.",
    "Practice makes a person better every single day.",
    "Coffee helps me think but sleep helps me more.",
    "Small steps every day lead to big results."
];

const sentenceBox = document.getElementById("sentence");
const typingInput = document.getElementById("typing-input");
const timeBox = document.getElementById("time");
const wpmBox = document.getElementById("wpm");
const mistakesBox = document.getElementById("mistakes");
const resetBtn = document.getElementById("reset-btn");

let currentSentence = "";
let timeLeft = 30;
let started = false;
let timer = null;

function loadSentence() {
    const index = Math.floor(Math.random() * sentences.length);
    currentSentence = sentences[index];

    let html = "";
    for (let i = 0; i < currentSentence.length; i++) {
        html = html + `<span>${currentSentence[i]}</span>`;
    }

    sentenceBox.innerHTML = html;
}

typingInput.addEventListener("input", function () {
    console.log(typingInput.value);
});

loadSentence();
typingInput.focus();