document.getElementById("checkinForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const classCode = document.getElementById("classCode").value;
    const security = document.getElementById("security").value;

    const record = {
        date: new Date().toLocaleString(),
        classCode: classCode,
        securityAnswer: security,
        status: "Present"
    };

    let history = JSON.parse(sessionStorage.getItem("attendanceRecords")) || [];
    history.push(record);

    sessionStorage.setItem("attendanceRecords", JSON.stringify(history));

    window.location.href = "history.html";
});
