const student = JSON.parse(sessionStorage.getItem("studentData"));

if (student) {
    document.getElementById("studentName").textContent = student.name + " (" + student.studentId + ")";
}

// Load attendance data from sessionStorage
const records = JSON.parse(sessionStorage.getItem("attendanceRecords")) || [];

const historyBody = document.getElementById("historyBody");

// لو مفيش بيانات
if (records.length === 0) {
    historyBody.innerHTML = `
        <tr>
            <td colspan="4" style="text-align:center; padding:20px;">No attendance records found.</td>
        </tr>
    `;
} else {
    // لو فيه بيانات — اعرضها
    records.forEach(record => {
        const row = `
            <tr>
                <td>${record.date}</td>
                <td>${record.classCode}</td>
                <td>${record.securityAnswer || "-"}</td>
                <td>${record.status}</td>
            </tr>
        `;
        historyBody.innerHTML += row;
    });
}
