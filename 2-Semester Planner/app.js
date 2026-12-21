let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

const subjectInput = document.getElementById("subject-input");
const addSubjectBtn = document.getElementById("add-subject-btn");
const subjectsBox = document.querySelector(".subjects");

function saveSubjects() {
    localStorage.setItem("subjects", JSON.stringify(subjects));
}

function findSubject(subjectId) {
    for (let i = 0; i < subjects.length; i++) {
        if (subjects[i].id === subjectId) {
            return subjects[i];
        }
    }
}

function drawSubjects() {
    let html = "";

    for (let i = 0; i < subjects.length; i++) {
        const subject = subjects[i];
        let topicsHtml = "";

        for (let j = 0; j < subject.topics.length; j++) {
            const topic = subject.topics[j];

            topicsHtml = topicsHtml + `
                <div class="topic">
                    <input type="checkbox" id="topic-${topic.id}" ${topic.done ? "checked" : ""} onchange="toggleTopic(${subject.id}, ${topic.id})">
                    <label for="topic-${topic.id}">${topic.text}</label>
                </div>
            `;
        }

        html = html + `
            <div class="card">
                <div class="card-top">
                    <h2>${subject.name}</h2>
                    <button class="delete-btn" onclick="deleteSubject(${subject.id})">Delete</button>
                </div>

                <div class="topics">${topicsHtml}</div>

                <div class="add-topic-bar">
                    <input type="text" id="topic-input-${subject.id}" class="pill-input" placeholder="Enter Topic Name">
                    <button class="pill-btn" onclick="addTopic(${subject.id})">Add Topic</button>
                </div>
            </div>
        `;
    }

    subjectsBox.innerHTML = html;
}

function deleteSubject(subjectId) {
    subjects = subjects.filter(function (subject) {
        return subject.id !== subjectId;
    });

    saveSubjects();
    drawSubjects();
}

function addTopic(subjectId) {
    const input = document.getElementById("topic-input-" + subjectId);
    const text = input.value.trim();

    if (text === "") {
        return;
    }

    const subject = findSubject(subjectId);

    subject.topics.push({
        id: Date.now(),
        text: text,
        done: false
    });

    saveSubjects();
    drawSubjects();
}

function toggleTopic(subjectId, topicId) {
    const subject = findSubject(subjectId);

    for (let i = 0; i < subject.topics.length; i++) {
        if (subject.topics[i].id === topicId) {
            subject.topics[i].done = !subject.topics[i].done;
        }
    }

    saveSubjects();
    drawSubjects();
}

addSubjectBtn.addEventListener("click", function () {
    const name = subjectInput.value.trim();

    if (name === "") {
        return;
    }

    subjects.push({
        id: Date.now(),
        name: name,
        topics: []
    });

    subjectInput.value = "";
    saveSubjects();
    drawSubjects();
});

drawSubjects();