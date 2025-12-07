document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        studentId: document.getElementById("studentId").value,
        faculty: document.getElementById("faculty").value
    };

    sessionStorage.setItem("studentData", JSON.stringify(student));
    window.location.href = "checkin.html";
});
