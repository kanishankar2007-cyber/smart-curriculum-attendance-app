let attendanceRecords = JSON.parse(localStorage.getItem("attendanceRecords")) || [];
let students = JSON.parse(localStorage.getItem("students")) || [];
let activities = JSON.parse(localStorage.getItem("activities")) || [];
function showPage(pageId) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");
        if (pageId === "reports") {
        displayReports();
    }
}

function addStudent() {

    let name = document.getElementById("studentName").value.trim();
    let roll = document.getElementById("rollNumber").value.trim();
    let department = document.getElementById("department").value.trim();

    if (name === "" || roll === "" || department === "") {
        alert("Please fill all student details!");
        return;
    }

    let duplicate = students.some(function(student) {
        return student.roll.toLowerCase() === roll.toLowerCase();
    });

    if (duplicate) {
        alert("This roll number already exists!");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        department: department
    };

    students.push(student);

    saveStudents();
    displayStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("rollNumber").value = "";
    document.getElementById("department").value = "";

    alert("Student added successfully!");
}

function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(function(student, index) {

        let row = document.createElement("tr");

        let nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        let rollCell = document.createElement("td");
        rollCell.textContent = student.roll;

        let departmentCell = document.createElement("td");
        departmentCell.textContent = student.department;

        let actionCell = document.createElement("td");
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function() {
            deleteStudent(index);
        };

        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(rollCell);
        row.appendChild(departmentCell);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    document.getElementById("totalStudents").textContent = students.length;
    populateAttendanceStudents();
    updateDashboard();
}

function deleteStudent(index) {

    let confirmDelete = confirm("Do you want to delete this student?");

    if (confirmDelete) {
        students.splice(index, 1);
        saveStudents();
        displayStudents();
    }
}

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

displayStudents();
function populateAttendanceStudents() {

    const attendanceSelect = document.getElementById("attendanceStudent");

    attendanceSelect.innerHTML = '<option value="">Select Student</option>';

    students.forEach(function(student) {

        const option = document.createElement("option");

        option.value = student.roll;
        option.textContent = student.name + " (" + student.roll + ")";

        attendanceSelect.appendChild(option);

    });
}
document.getElementById("attendanceDate").value =
    new Date().toISOString().split("T")[0];
function markAttendance() {

    let roll = document.getElementById("attendanceStudent").value;
    let date = document.getElementById("attendanceDate").value;
    let status = document.getElementById("attendanceStatus").value;

    if (roll === "" || date === "") {
        alert("Please select student and date!");
        return;
    }

    let student = students.find(s => s.roll === roll);
    let alreadyMarked = attendanceRecords.some(record =>
    record.roll === roll && record.date === date
);

if (alreadyMarked) {
    alert("Attendance already marked for this student on this date!");
    return;
}

    let record = {
        name: student.name,
        roll: student.roll,
        date: date,
        status: status
    };

    attendanceRecords.push(record);

    localStorage.setItem(
        "attendanceRecords",
        JSON.stringify(attendanceRecords)
    );

    displayAttendance();

    alert("Attendance saved successfully!");
}
function displayAttendance() {

    let table = document.getElementById("attendanceTable");

    table.innerHTML = "";

    attendanceRecords.forEach(function(record) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${record.name}</td>
            <td>${record.roll}</td>
            <td>${record.date}</td>
            <td>${record.status}</td>
        `;

        table.appendChild(row);
    });
     updateDashboard();
}
displayAttendance();   
function addActivity() {

    let name = document.getElementById("activityName").value;
    let date = document.getElementById("activityDate").value;
    let description = document.getElementById("activityDescription").value;

    if (name === "" || date === "" || description === "") {
        alert("Please fill all the activity details!");
        return;
    }

    let activity = {
        name: name,
        date: date,
        description: description
    };

    activities.push(activity);

    localStorage.setItem("activities", JSON.stringify(activities));
    displayActivities();

    alert("Activity added successfully!");

    document.getElementById("activityName").value = "";
    document.getElementById("activityDate").value = "";
    document.getElementById("activityDescription").value = "";
}
function displayActivities() {

    let table = document.getElementById("activityTable");

    table.innerHTML = "";

    activities.forEach(function(activity, index) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${activity.name}</td>
            <td>${activity.date}</td>
            <td>${activity.description}</td>
            <td>
                <button onclick="deleteActivity(${index})">Delete</button>
            </td>
        `;

        table.appendChild(row);

    });
     updateDashboard();
}
function deleteActivity(index) {

    let confirmDelete = confirm("Do you want to delete this activity?");

    if (confirmDelete) {

        activities.splice(index, 1);

        localStorage.setItem("activities", JSON.stringify(activities));

        displayActivities();

        alert("Activity deleted successfully!");
    }
}
displayActivities();
document.getElementById("activityDate").value =
    new Date().toISOString().split("T")[0]; 
function displayReports() {

    document.getElementById("totalReportStudents").textContent =
        students.length;

    document.getElementById("totalPresent").textContent =
        attendanceRecords.filter(record =>
            record.status === "Present"
        ).length;

    document.getElementById("totalAbsent").textContent =
        attendanceRecords.filter(record =>
            record.status === "Absent"
        ).length;

    document.getElementById("totalReportActivities").textContent =
        activities.length;

    let table = document.getElementById("reportTable");

    table.innerHTML = "";

    students.forEach(function(student) {

        let studentRecords = attendanceRecords.filter(record =>
            record.roll === student.roll
        );

        let present = studentRecords.filter(record =>
            record.status === "Present"
        ).length;

        let absent = studentRecords.filter(record =>
            record.status === "Absent"
        ).length;

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${present}</td>
            <td>${absent}</td>
        `;

        table.appendChild(row);

    });
}

function updateDashboard() {

    // Total Students
    document.getElementById("totalStudents").textContent =
        students.length;

    // Total Activities
    document.getElementById("totalActivities").textContent =
        activities.length;

    // Total Attendance
    document.getElementById("totalAttendance").textContent =
        attendanceRecords.length;

    // Recent Activities
    let table = document.getElementById("recentActivityTable");

    table.innerHTML = "";

    let recentActivities = activities.slice(-5).reverse();

    recentActivities.forEach(function(activity) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${activity.name}</td>
            <td>${activity.date}</td>
            <td>${activity.description}</td>
        `;

        table.appendChild(row);
    });
}
updateDashboard();
// CURRICULUM ACTIVITIES MODULE

function addActivity() {

    let name = document.getElementById("activityName").value;
    let date = document.getElementById("activityDate").value;
    let description = document.getElementById("activityDescription").value;

    if (name === "" || date === "" || description === "") {
        alert("Please fill all activity details!");
        return;
    }

    activities.push({
        name: name,
        date: date,
        description: description
    });

    localStorage.setItem("activities", JSON.stringify(activities));

    displayActivities();

    document.getElementById("activityName").value = "";
    document.getElementById("activityDate").value = "";
    document.getElementById("activityDescription").value = "";

    alert("Activity added successfully!");
}


function displayActivities() {

    let table = document.getElementById("activityTable");

    table.innerHTML = "";

    activities.forEach(function(activity, index) {

        let row = table.insertRow();

        row.insertCell(0).textContent = activity.name;
        row.insertCell(1).textContent = activity.date;
        row.insertCell(2).textContent = activity.description;

        let actionCell = row.insertCell(3);

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteActivity(index);
        };

        actionCell.appendChild(deleteButton);

    });

    document.getElementById("totalActivities").textContent = activities.length;
    document.getElementById("totalReportActivities").textContent = activities.length;
}


function deleteActivity(index) {

    if (confirm("Do you want to delete this activity?")) {

        activities.splice(index, 1);

        localStorage.setItem("activities", JSON.stringify(activities));

        displayActivities();
    }
}

function downloadAttendanceReport() {

    let csv = "Student Name,Roll Number,Date,Status\n";

    attendanceRecords.forEach(function(record) {

        let student = students.find(function(s) {
            return s.roll === record.roll;
        });

        let studentName = student ? student.name : record.name;

        csv += studentName + "," +
               record.roll + "," +
               record.date + "," +
               record.status + "\n";

    });

    let blob = new Blob([csv], {
        type: "text/csv"
    });

    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Attendance_Report.csv";

    link.click();

    URL.revokeObjectURL(link.href);
}


       

  
