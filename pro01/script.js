function showMessage() {
    alert("Thank you for visiting my portfolio!");
}
function changeText() {
    document.getElementById("demo").innerHTML =
        "JavaScript makes websites interactive!";
}
function toggleMode() {
    document.body.classList.toggle("dark-mode");
}
function showDateTime() {
    document.getElementById("dateTime").innerHTML =
        new Date().toLocaleString();
}

showDateTime();
setInterval(showDateTime, 1000);
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
let visits = sessionStorage.getItem("visits");

if (visits === null) {
    visits = 0;
}

visits++;

sessionStorage.setItem("visits", visits);

document.getElementById("visits").innerHTML = visits;
function greetVisitor() {
    let hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 17) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }

    alert(greeting + " Welcome to my portfolio!");
}

greetVisitor();
let messageBox = document.getElementById("message");

messageBox.addEventListener("input", function () {
    let count = messageBox.value.length;
    if (count === 100) {
    alert("You have reached the 100 character limit!");
}
    document.getElementById("charCount").innerHTML = count;
    document.getElementById("remaining").innerHTML = 100 - count;
});
function clearMessage() {
    document.getElementById("message").value = "";
    document.getElementById("charCount").innerHTML = 0;
    document.getElementById("remaining").innerHTML = 100;
}
function submitMessage() {
    let message = document.getElementById("message").value;

    if (message.trim() === "") {
        alert("Please write a message first!");
    } else {
        alert("Thank you! Your message has been submitted successfully.");
        document.getElementById("message").value = "";
        document.getElementById("charCount").innerHTML = 0;
        document.getElementById("remaining").innerHTML = 100;
    }
}
function showProject() {
    alert("This project is part of my Full Stack Development learning!");
}