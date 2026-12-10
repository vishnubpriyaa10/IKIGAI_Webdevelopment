// Course information used by the course cards and video lesson.
var courses = {
    cpp: {
        title: "C++ Basics",
        domain: "Programming",
        description: "Learn variables, data types, operators, conditions, loops and functions in C++.",
        video: "https://www.youtube.com/embed/ZzaPdXTrSb8"
    },
    java: {
        title: "Java Basics",
        domain: "Programming",
        description: "Understand Java syntax, variables, conditions, loops and object-oriented programming basics.",
        video: "https://www.youtube.com/embed/eIrMbAQSU34"
    },
    html: {
        title: "HTML Fundamentals",
        domain: "Frontend",
        description: "Learn headings, paragraphs, links, images, lists and forms to create web page structure.",
        video: "https://www.youtube.com/embed/qz0aGYrrlhU"
    },
    css: {
        title: "CSS Fundamentals",
        domain: "Frontend",
        description: "Learn how to style HTML pages using colours, fonts, margins, padding and simple layouts.",
        video: "https://www.youtube.com/embed/yfoY53QXEnI"
    },
    javascript: {
        title: "JavaScript Basics",
        domain: "Frontend",
        description: "Learn variables, functions, conditions, events and basic DOM manipulation.",
        video: "https://www.youtube.com/embed/W6NZfCO5SIk"
    },
    sql: {
        title: "SQL Basics",
        domain: "Backend",
        description: "Learn SELECT, INSERT, UPDATE, DELETE and how to work with database tables.",
        video: "https://www.youtube.com/embed/HXV3zeQKqGY"
    },
    databases: {
        title: "Database Fundamentals",
        domain: "Backend",
        description: "Understand databases, tables, rows, columns, primary keys and relationships.",
        video: "https://www.youtube.com/embed/4Z9KEBexzcM"
    }
};

var selectedCourse = new URLSearchParams(window.location.search).get("course");
var titleElement = document.getElementById("course-title");
var descriptionElement = document.getElementById("course-description");
var domainElement = document.getElementById("course-domain");
var courseDetails = document.getElementById("course-details");
var courseList = document.getElementById("course-list");
var enrollButton = document.getElementById("enroll-button");
var videoArea = document.getElementById("video-area");
var videoElement = document.getElementById("course-video");
var youtubeLink = document.getElementById("youtube-link");
var watchedButton = document.getElementById("watched-button");
var watchMessage = document.getElementById("watch-message");
var quizLink = document.getElementById("quiz-link");

if (selectedCourse && courses[selectedCourse]) {
    var course = courses[selectedCourse];

    courseList.hidden = true;
    courseDetails.hidden = false;
    titleElement.textContent = course.title;
    descriptionElement.textContent = course.description;
    domainElement.textContent = course.domain + " Course";
    quizLink.href = "../person_3_quizzes/quizzes.html?course=" + selectedCourse;

    function getSavedCourseIds(storageKey) {
        return JSON.parse(localStorage.getItem(storageKey) || "[]");
    }

    function showEnrolledCourse() {
        enrollButton.hidden = true;
        videoArea.hidden = false;
        videoElement.src = course.video;
        youtubeLink.href = course.video.replace("/embed/", "/watch?v=");
        quizLink.hidden = getSavedCourseIds("learnifyWatched").indexOf(selectedCourse) === -1;
    }

    enrollButton.addEventListener("click", function () {
        var enrolledCourses = getSavedCourseIds("learnifyEnrolled");

        if (enrolledCourses.indexOf(selectedCourse) === -1) {
            enrolledCourses.push(selectedCourse);
            localStorage.setItem("learnifyEnrolled", JSON.stringify(enrolledCourses));
        }

        showEnrolledCourse();
    });

    var enrolledCourses = getSavedCourseIds("learnifyEnrolled");
    var watchedCourses = getSavedCourseIds("learnifyWatched");

    if (enrolledCourses.indexOf(selectedCourse) !== -1 || watchedCourses.indexOf(selectedCourse) !== -1) {
        showEnrolledCourse();
    }

    watchedButton.addEventListener("click", function () {
        var watchedCourses = getSavedCourseIds("learnifyWatched");

        if (watchedCourses.indexOf(selectedCourse) === -1) {
            watchedCourses.push(selectedCourse);
        }

        localStorage.setItem("learnifyWatched", JSON.stringify(watchedCourses));
        watchMessage.textContent = "Video marked as completed. Take the quiz to complete this course.";
        quizLink.hidden = false;
    });

    courseDetails.scrollIntoView({ behavior: "smooth" });
}
