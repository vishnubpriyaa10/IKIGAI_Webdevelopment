// Three simple questions are available for every course.
var quizData = {
    cpp: {
        title: "C++ Quiz",
        questions: [
            { question: "Which symbol ends most C++ statements?", options: [";", ":", "."], answer: 0 },
            { question: "Which keyword is used to declare an integer?", options: ["string", "int", "text"], answer: 1 },
            { question: "Which loop checks a condition before running?", options: ["while", "do-while only", "switch"], answer: 0 }
        ]
    },
    java: {
        title: "Java Quiz",
        questions: [
            { question: "Which keyword is used to create a class?", options: ["class", "define", "object"], answer: 0 },
            { question: "Which method is the usual starting point of a Java program?", options: ["start()", "main()", "run()"], answer: 1 },
            { question: "Which type stores whole numbers?", options: ["int", "boolean", "char"], answer: 0 }
        ]
    },
    html: {
        title: "HTML Quiz",
        questions: [
            { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language"], answer: 0 },
            { question: "Which tag creates a paragraph?", options: ["<h1>", "<p>", "<img>"], answer: 1 },
            { question: "Which attribute gives an image its file path?", options: ["href", "src", "alt"], answer: 1 }
        ]
    },
    css: {
        title: "CSS Quiz",
        questions: [
            { question: "What does CSS control?", options: ["Web page styling", "Database storage", "Server hardware"], answer: 0 },
            { question: "Which property changes text colour?", options: ["font-size", "color", "padding"], answer: 1 },
            { question: "Which symbol selects a class in CSS?", options: ["#", ".", "*"], answer: 1 }
        ]
    },
    javascript: {
        title: "JavaScript Quiz",
        questions: [
            { question: "Which keyword can declare a variable?", options: ["let", "style", "href"], answer: 0 },
            { question: "Which method selects an element by its ID?", options: ["getElementById()", "getClass()", "queryPage()"], answer: 0 },
            { question: "Which event happens when a button is pressed?", options: ["hover", "click", "loadcss"], answer: 1 }
        ]
    },
    sql: {
        title: "SQL Quiz",
        questions: [
            { question: "Which command retrieves data?", options: ["SELECT", "REMOVE", "OPEN"], answer: 0 },
            { question: "Which command adds a new row?", options: ["INSERT", "UPDATE", "DELETE"], answer: 0 },
            { question: "Which clause filters rows?", options: ["ORDER BY", "WHERE", "GROUP"], answer: 1 }
        ]
    },
    databases: {
        title: "Database Quiz",
        questions: [
            { question: "A database is used to store what?", options: ["Organised data", "Only images", "Only web pages"], answer: 0 },
            { question: "What is a row in a table commonly called?", options: ["Record", "Folder", "Style"], answer: 0 },
            { question: "What does a primary key identify?", options: ["A table colour", "A unique row", "A database name"], answer: 1 }
        ]
    }
};

var selectedCourse = new URLSearchParams(window.location.search).get("course");
var courseList = document.getElementById("quiz-course-list");
var quizArea = document.getElementById("quiz-area");
var quizLocked = document.getElementById("quiz-locked");
var courseLink = document.getElementById("course-link");
var quizTitle = document.getElementById("quiz-title");
var questionList = document.getElementById("question-list");
var quizForm = document.getElementById("quiz-form");
var quizResult = document.getElementById("quiz-result");
var watchedCourses = JSON.parse(localStorage.getItem("learnifyWatched") || "[]");

if (selectedCourse && quizData[selectedCourse]) {
    courseList.hidden = true;
    if (watchedCourses.indexOf(selectedCourse) === -1) {
        quizLocked.hidden = false;
        courseLink.href = "../person_2_course_exploration/course_exploration.html?course=" + selectedCourse;
    } else {
        quizArea.hidden = false;
        quizTitle.textContent = quizData[selectedCourse].title;

        var questions = quizData[selectedCourse].questions;

        for (var i = 0; i < questions.length; i++) {
            var questionDiv = document.createElement("div");
            questionDiv.className = "question";

            var questionText = document.createElement("p");
            questionText.textContent = (i + 1) + ". " + questions[i].question;
            questionDiv.appendChild(questionText);

            for (var j = 0; j < questions[i].options.length; j++) {
                var label = document.createElement("label");
                var radio = document.createElement("input");
                radio.type = "radio";
                radio.name = "question" + i;
                radio.value = j;
                radio.required = true;
                label.appendChild(radio);
                label.appendChild(document.createTextNode(" " + questions[i].options[j]));
                questionDiv.appendChild(label);
            }

            questionList.appendChild(questionDiv);
        }

        quizForm.addEventListener("submit", function (event) {
            event.preventDefault();

            var score = 0;

            for (var k = 0; k < questions.length; k++) {
                var selectedAnswer = document.querySelector('input[name="question' + k + '"]:checked');

                if (selectedAnswer && Number(selectedAnswer.value) === questions[k].answer) {
                    score++;
                }
            }

            var completedQuizzes = JSON.parse(localStorage.getItem("learnifyQuizzes") || "[]");

            if (completedQuizzes.indexOf(selectedCourse) === -1) {
                completedQuizzes.push(selectedCourse);
            }

            localStorage.setItem("learnifyQuizzes", JSON.stringify(completedQuizzes));

            quizResult.textContent = "Your score: " + score + " out of " + questions.length + ". Quiz submitted successfully.";

            quizResult.textContent += " Your video is also completed. This course is now marked as completed!";
        });
    }
} else {
    var quizLinks = document.querySelectorAll(".quiz-card .button[data-course]");

    quizLinks.forEach(function (link) {
        if (watchedCourses.indexOf(link.getAttribute("data-course")) === -1) {
            link.hidden = true;
            link.parentElement.querySelector(".quiz-lock-message").hidden = false;
        }
    });
}
