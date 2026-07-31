const form = document.getElementById("applicationForm");

if (form) {
form.addEventListener("submit", function (event) {


    event.preventDefault();

    const name = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const course = document.getElementById("course").value;

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("course", course);

    window.location.href = "details.html";

});


}

/* This code runs on details.html */

const showName = document.getElementById("showName");
const showEmail = document.getElementById("showEmail");
const showPhone = document.getElementById("showPhone");
const showCourse = document.getElementById("showCourse");

if (showName) {
showName.textContent = localStorage.getItem("name");

showEmail.textContent = localStorage.getItem("email");

showPhone.textContent = localStorage.getItem("phone");

showCourse.textContent = localStorage.getItem("course");

}
