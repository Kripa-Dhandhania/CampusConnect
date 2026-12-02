
// ========================================
// CAMPUSCONNECT - STUDENT PORTAL
// ========================================

// SAMPLE COLLEGE DATA
// These are demonstration records, not actual academic records.

const subjects = [
    { name: "Data Engineering", attendance: 92, attended: 23, total: 25 },
    { name: "Cloud Computing", attendance: 84, attended: 21, total: 25 },
    { name: "Machine Learning", attendance: 88, attended: 22, total: 25 },
    { name: "DevOps Engineering", attendance: 80, attended: 20, total: 25 },
    { name: "Advanced Databases", attendance: 76, attended: 19, total: 25 },
    { name: "Software Testing", attendance: 90, attended: 18, total: 20 }
];

const assignments = [
    {
        title: "Kubernetes Deployment Lab",
        subject: "DevOps Engineering",
        due: "05 Dec 2026",
        icon: "☁",
        status: "Pending"
    },
    {
        title: "Machine Learning Report",
        subject: "Machine Learning",
        due: "08 Dec 2026",
        icon: "✧",
        status: "Pending"
    },
    {
        title: "SQL Optimization Task",
        subject: "Advanced Databases",
        due: "10 Dec 2026",
        icon: "▤",
        status: "Pending"
    },
    {
        title: "Cloud Architecture Assignment",
        subject: "Cloud Computing",
        due: "12 Dec 2026",
        icon: "☁",
        status: "Submitted"
    }
];

let announcements = [
    {
        title: "Semester Examination Schedule",
        details: "The examination timetable will be published shortly.",
        date: "02 Dec 2026"
    },
    {
        title: "Technical Fest 2026",
        details: "Registrations are open for the annual technical fest.",
        date: "01 Dec 2026"
    },
    {
        title: "Library Notice",
        details: "Library timings have been extended during examination week.",
        date: "30 Nov 2026"
    }
];

const timetable = [
    {
        time: "09:00 - 10:00",
        classes: [
            "Data Engineering",
            "Machine Learning",
            "Cloud Computing",
            "DevOps Engineering",
            "Advanced Databases"
        ]
    },
    {
        time: "10:00 - 11:00",
        classes: [
            "Cloud Computing",
            "Data Engineering",
            "DevOps Engineering",
            "Machine Learning",
            "Software Testing"
        ]
    },
    {
        time: "11:00 - 12:00",
        classes: [
            "Machine Learning Lab",
            "Advanced Databases",
            "Data Engineering",
            "Cloud Computing",
            "DevOps Lab"
        ]
    },
    {
        time: "12:00 - 01:00",
        classes: [
            "Software Testing",
            "DevOps Engineering",
            "Advanced Databases",
            "Software Testing",
            "Machine Learning"
        ]
    }
];

const weeklyDays = ["MON", "TUE", "WED", "THU", "FRI"];

const todayClasses = [
    { time: "09:00 AM", subject: "Data Engineering", room: "Room 204" },
    { time: "10:00 AM", subject: "Cloud Computing", room: "Lab 3" },
    { time: "11:00 AM", subject: "Machine Learning", room: "Room 108" },
    { time: "12:00 PM", subject: "DevOps Engineering", room: "Room 204" }
];


// ========================================
// DATE AND GREETING
// ========================================

function updateDate() {

    const now = new Date();
    const hour = now.getHours();

    let greeting = "Good morning";

    if (hour >= 12 && hour < 17) {
        greeting = "Good afternoon";
    } else if (hour >= 17) {
        greeting = "Good evening";
    }

    document.getElementById("currentDate").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("pageTitle").innerHTML =
        `${greeting}, Kripa! <span>✦</span>`;
}


// ========================================
// SIDEBAR NAVIGATION
// ========================================

function navigateTo(page) {

    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(page);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${page}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    const titles = {
        dashboard: ["Good to see you again!", "Here's what's happening with your academics today."],
        attendance: ["My Attendance", "Keep track of your academic attendance."],
        timetable: ["My Timetable", "Plan your classes and make every hour count."],
        assignments: ["My Assignments", "Stay ahead of your academic deadlines."],
        results: ["My Results", "Your academic achievements and performance."],
        announcements: ["Campus Announcements", "Stay connected with everything happening on campus."],
        admin: ["Admin Dashboard", "Manage your college's academic updates."]
    };

    if (titles[page]) {
        document.getElementById("pageTitle").innerHTML =
            `${titles[page][0]} <span>✦</span>`;

        document.getElementById("pageSubtitle").textContent =
            titles[page][1];
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Attach navigation events

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const page = this.dataset.page;

        navigateTo(page);
    });

});


// ========================================
// ATTENDANCE STATISTICS
// ========================================

function calculateAttendance() {

    let totalAttended = 0;
    let totalClasses = 0;

    subjects.forEach(subject => {
        totalAttended += subject.attended;
        totalClasses += subject.total;
    });

    return Math.round((totalAttended / totalClasses) * 100);
}

function renderAttendance() {

    const attendance = calculateAttendance();

    document.getElementById("attendanceValue").textContent =
        attendance + "%";

    document.getElementById("overallAttendance").textContent =
        attendance + "%";

    document.getElementById("attendanceCircle").style.background =
        `conic-gradient(#9279d9 0% ${attendance}%, #e9e2f7 ${attendance}% 100%)`;

    const container = document.getElementById("subjectAttendance");

    container.innerHTML = "";

    subjects.forEach(subject => {

        const color = subject.attendance < 75 ? "#e5a0ad" : "#a68de4";

        container.innerHTML += `
            <div class="subject-row">

                <div class="subject-top">
                    <strong>${subject.name}</strong>
                    <span>${subject.attendance}%</span>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width:${subject.attendance}%; background:${color}">
                    </div>
                </div>

                <small style="color:#89859b;font-size:9px">
                    ${subject.attended} of ${subject.total} classes attended
                </small>

            </div>
        `;
    });
}


// ========================================
// ATTENDANCE CHART
// ========================================

const chartCanvas = document.getElementById("attendanceChart");

const attendanceChart = new Chart(chartCanvas, {

    type: "bar",

    data: {

        labels: subjects.map(subject => subject.name),

        datasets: [{
            label: "Attendance %",
            data: subjects.map(subject => subject.attendance),

            backgroundColor: [
                "#a992e8",
                "#b8a5ec",
                "#d3b2dc",
                "#9bb5dc",
                "#e8b9cb",
                "#a8d4c0"
            ],

            borderRadius: 7,
            borderSkipped: false
        }]

    },

    options: {

        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {

            y: {
                beginAtZero: true,
                max: 100,

                ticks: {
                    color: "#89859b",
                    callback: value => value + "%"
                },

                grid: {
                    color: "#f0edf5"
                }
            },

            x: {
                ticks: {
                    color: "#89859b",
                    maxRotation: 35,
                    minRotation: 0,
                    font: { size: 9 }
                },

                grid: {
                    display: false
                }
            }

        }

    }

});


// ========================================
// TODAY'S SCHEDULE
// ========================================

function renderTodaySchedule() {

    const container = document.getElementById("todaySchedule");

    container.innerHTML = "";

    todayClasses.forEach(item => {

        container.innerHTML += `
            <div class="schedule-item">

                <div class="schedule-time">
                    ${item.time}
                </div>

                <div class="schedule-color"></div>

                <div class="schedule-details">
                    <strong>${item.subject}</strong>
                    <small>${item.room}</small>
                </div>

            </div>
        `;
    });
}


// ========================================
// WEEKLY TIMETABLE
// ========================================

function renderTimetable() {

    const container = document.getElementById("timetableBody");

    container.innerHTML = "";

    timetable.forEach(row => {

        let html = `<tr><td><strong>${row.time}</strong></td>`;

        row.classes.forEach(subject => {

            html += `<td>${subject}</td>`;

        });

        html += "</tr>";

        container.innerHTML += html;
    });
}


// ========================================
// ASSIGNMENTS
// ========================================

function renderAssignments() {

    const dashboardContainer =
        document.getElementById("dashboardAssignments");

    const allContainer =
        document.getElementById("allAssignments");

    dashboardContainer.innerHTML = "";
    allContainer.innerHTML = "";

    const pending = assignments.filter(item =>
        item.status === "Pending"
    );

    document.getElementById("pendingValue").textContent =
        String(pending.length).padStart(2, "0");

    assignments.forEach((item, index) => {

        const html = `
            <div class="assignment-item">

                <div class="assignment-icon">
                    ${item.icon}
                </div>

                <div class="assignment-info">
                    <strong>${item.title}</strong>
                    <small>${item.subject} · Due ${item.due}</small>
                </div>

                <span class="due-tag"
                    style="${item.status === "Submitted" ?
                        "background:#e6f5ed;color:#48a987" : ""}">
                    ${item.status}
                </span>

            </div>
        `;

        if (index < 3) {
            dashboardContainer.innerHTML += html;
        }

        allContainer.innerHTML += html;
    });
}


// ========================================
// ANNOUNCEMENTS
// ========================================

function renderAnnouncements() {

    const dashboardContainer =
        document.getElementById("dashboardAnnouncements");

    const allContainer =
        document.getElementById("allAnnouncements");

    dashboardContainer.innerHTML = "";
    allContainer.innerHTML = "";

    announcements.forEach((item, index) => {

        const html = `
            <div class="announcement-item">

                <div class="announcement-icon">♧</div>

                <div class="announcement-info">
                    <strong>${item.title}</strong>
                    <small>${item.details}</small>
                    <small>${item.date}</small>
                </div>

            </div>
        `;

        if (index < 3) {
            dashboardContainer.innerHTML += html;
        }

        allContainer.innerHTML += html;
    });

    document.getElementById("announcementCount").textContent =
        announcements.length;
}


// ========================================
// ADMIN ANNOUNCEMENT FORM
// ========================================

document.getElementById("announcementForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const title =
            document.getElementById("announcementTitle").value.trim();

        const details =
            document.getElementById("announcementText").value.trim();

        if (!title || !details) return;

        const newAnnouncement = {
            title: title,
            details: details,
            date: new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            })
        };

        announcements.unshift(newAnnouncement);

        renderAnnouncements();

        this.reset();

        alert("Announcement published successfully!");

    }
);


// ========================================
// NOTIFICATIONS
// ========================================

function showNotifications() {

    const pending = assignments.filter(item =>
        item.status === "Pending"
    ).length;

    alert(
        "CampusConnect Notifications\n\n" +
        "You have " + pending + " pending assignments.\n" +
        announcements.length + " campus announcements available."
    );

}


// ========================================
// INITIALIZE APPLICATION
// ========================================

function initializeCampusConnect() {

    updateDate();

    renderAttendance();

    renderTodaySchedule();

    renderTimetable();

    renderAssignments();

    renderAnnouncements();

    console.log("CampusConnect initialized successfully!");

}

initializeCampusConnect();
