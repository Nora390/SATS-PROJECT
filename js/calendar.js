// Load attendance data
const records = JSON.parse(sessionStorage.getItem("attendanceRecords")) || [];

// Months + Years
const monthSelect = document.getElementById("monthSelect");
const yearSelect = document.getElementById("yearSelect");

// Fill month dropdown
const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
];

monthNames.forEach((m, i) => {
    monthSelect.innerHTML += `<option value="${i}">${m}</option>`;
});

// Fill years (current year only enough)
const currentYear = new Date().getFullYear();
for (let y = currentYear - 1; y <= currentYear + 1; y++) {
    yearSelect.innerHTML += `<option value="${y}">${y}</option>`;
}

// Set defaults
monthSelect.value = new Date().getMonth();
yearSelect.value = currentYear;

monthSelect.addEventListener("change", generateCalendar);
yearSelect.addEventListener("change", generateCalendar);

function generateCalendar() {
    const month = parseInt(monthSelect.value);
    const year = parseInt(yearSelect.value);

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    // Create weekday labels
    const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    days.forEach(d => {
        calendar.innerHTML += `<div class="day-label">${d}</div>`;
    });

    // Empty slots before first day
    for (let i = 0; i < firstDay; i++) {
        calendar.innerHTML += `<div></div>`;
    }

    // Fill days
    for (let day = 1; day <= totalDays; day++) {
        const dateString = `${day}-${month + 1}-${year}`;

        // Check attendance record
        const record = records.find(r => {
            const d = new Date(r.date);
            return (
                d.getDate() === day &&
                d.getMonth() === month &&
                d.getFullYear() === year
            );
        });

        let statusClass = "";
        let content = `${day}`;

        if (record) {
            statusClass = "present";
            content += `<br><span class="code">${record.classCode}</span>`;
        }

        calendar.innerHTML += `
            <div class="calendar-day ${statusClass}">
                ${content}
            </div>
        `;
    }
}

generateCalendar();
