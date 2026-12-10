// Homepage JavaScript
// Course navigation is handled by the links in the HTML file.

var exploreLinks = document.querySelectorAll(".course-card .button");

for (var i = 0; i < exploreLinks.length; i++) {
    exploreLinks[i].addEventListener("click", function () {
        // The selected course is opened on the Course Exploration page.
    });
}
