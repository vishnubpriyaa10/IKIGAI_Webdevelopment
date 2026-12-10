// Course names used on the progress page.
var courseNames = {
    cpp: "C++ Basics",
    java: "Java Basics",
    html: "HTML Fundamentals",
    css: "CSS Fundamentals",
    javascript: "JavaScript Basics",
    sql: "SQL Basics",
    databases: "Database Fundamentals"
};

var profileForm = document.getElementById("profile-form");
var profileMessage = document.getElementById("profile-message");

function updateActiveNavigation() {
    var activeHash = window.location.hash === "#profile" ? "#profile" : "#progress";
    var navigationLinks = document.querySelectorAll(".nav-container nav a[href^='#']");

    navigationLinks.forEach(function (link) {
        var isActive = link.getAttribute("href") === activeHash;
        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

updateActiveNavigation();
window.addEventListener("hashchange", updateActiveNavigation);

// Load saved profile details when the page opens.
var savedProfile = JSON.parse(localStorage.getItem("learnifyProfile") || "{}");

if (savedProfile.name) {
    document.getElementById("user-name").value = savedProfile.name;
    document.getElementById("college").value = savedProfile.college;
    document.getElementById("department").value = savedProfile.department;
    document.getElementById("email").value = savedProfile.email;
}

// Save the profile details in the browser.
profileForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var profile = {
        name: document.getElementById("user-name").value,
        college: document.getElementById("college").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value
    };

    localStorage.setItem("learnifyProfile", JSON.stringify(profile));
    profileMessage.textContent = "Profile saved successfully.";
});

// A course is completed only when its video and quiz are both completed.
var enrolledCourses = JSON.parse(localStorage.getItem("learnifyEnrolled") || "[]");
var watchedCourses = JSON.parse(localStorage.getItem("learnifyWatched") || "[]");
var completedQuizzes = JSON.parse(localStorage.getItem("learnifyQuizzes") || "[]");
var completedList = document.getElementById("completed-list");
var ongoingList = document.getElementById("ongoing-list");
var completedCount = 0;
var ongoingCount = 0;

for (var courseId in courseNames) {
    var isEnrolled = enrolledCourses.indexOf(courseId) !== -1;
    var isVideoCompleted = watchedCourses.indexOf(courseId) !== -1;
    var isQuizCompleted = completedQuizzes.indexOf(courseId) !== -1;

    if (!isEnrolled) {
        continue;
    }

    var item = document.createElement("div");
    item.className = "status-item";

    var courseName = document.createElement("p");
    courseName.textContent = courseNames[courseId];

    var statusLabel = document.createElement("span");
    statusLabel.className = "status-label";

    if (isVideoCompleted && isQuizCompleted) {
        statusLabel.textContent = "Completed";
        completedCount++;
    } else {
        statusLabel.textContent = "Ongoing";
        ongoingCount++;
    }

    item.appendChild(courseName);
    item.appendChild(statusLabel);

    if (statusLabel.textContent === "Completed") {
        completedList.appendChild(item);
    } else {
        ongoingList.appendChild(item);
    }
}

if (completedCount === 0) {
    completedList.innerHTML = "<p>No completed courses yet. Keep learning!</p>";
}

if (ongoingCount === 0) {
    if (completedCount === Object.keys(courseNames).length) {
        ongoingList.innerHTML = "<p>You have completed all available courses.</p>";
    } else {
        ongoingList.innerHTML = "<p>Enroll in a course to see your ongoing courses.</p>";
    }
}

completedCount = document.getElementById("completed-list").querySelectorAll(".status-item").length;
ongoingCount = document.getElementById("ongoing-list").querySelectorAll(".status-item").length;

document.getElementById("completed-count").textContent = completedCount;
document.getElementById("ongoing-count").textContent = ongoingCount;
