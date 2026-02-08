let students = [
{ roll: "121", name: "M JASMITHA RAJU", present: false },
{ roll: "122", name: "GEBRIAH TIMOTHY S", present: false },
{ roll: "123", name: "SRI VISHNU K KANNAN", present: false },
{ roll: "124", name: "A VEADAVARDHAN", present: false },
{ roll: "125", name: "ZAYNA FATHIMA N", present: false },
{ roll: "126", name: "NARASIMHA MURTHY", present: false },
{ roll: "129", name: "DIGO ADRIAN LOPEZ", present: false },
{ roll: "130", name: "MICHEAL MESSI A", present: false },
{ roll: "131", name: "RITA J", present: false },
{ roll: "132", name: "TAMILARASI K", present: false },
{ roll: "133", name: "K SHANMUKA NARAYANA", present: false },
{ roll: "134", name: "M S KARTHIK", present: false },
{ roll: "135", name: "ABDUL LATHIF", present: false },
{ roll: "136", name: "MOKSHA PRADHAYINI K", present: false },
{ roll: "137", name: "T SELVA KUMAR", present: false },
{ roll: "138", name: "PRAVIN KUMAR M", present: false },
{ roll: "141", name: "GANGADHAR K", present: false },
{ roll: "142", name: "AHAMED AADIL S", present: false },
{ roll: "143", name: "A R VIGNESH", present: false },
{ roll: "144", name: "SA SREEDHARAN", present: false },
{ roll: "145", name: "VENKATA SAI MAKANI", present: false },
{ roll: "146", name: "SURU RIKESH", present: false },
{ roll: "147", name: "RITURAJ PARRI", present: false },
{ roll: "148", name: "SANJAY J", present: false },
{ roll: "149", name: "DINESH TANGUDU", present: false },
{ roll: "150", name: "GAUTHAM RATHAN S", present: false },
{ roll: "151", name: "NITHISH R S", present: false },
{ roll: "152", name: "BAVIN DAVID B", present: false },
{ roll: "153", name: "M SHARATH ARJUN", present: false },
{ roll: "154", name: "GUGGILLA VENKATA SAI", present: false },
{ roll: "155", name: "ANALA PRASAD", present: false },
{ roll: "157", name: "KAUSTUV B", present: false },
{ roll: "158", name: "MOHITH SAI REDDY P", present: false },
{ roll: "168", name: "NIRAJIMITHAN G", present: false },
{ roll: "172", name: "ANDREW SHELTON V A", present: false },
{ roll: "173", name: "JERIN J", present: false },
{ roll: "174", name: "ROHAN RONALD", present: false },
{ roll: "177", name: "PREETHI M", present: false },
{ roll: "178", name: "RAYANKULA TEJASREE", present: false },
{ roll: "179", name: "ALEENA B MEDAYIL", present: false },
{ roll: "180", name: "SUHAIL", present: false },
{ roll: "181", name: "YANNABATINA VAMSI", present: false },
{ roll: "182", name: "DIWAKAR V", present: false },
{ roll: "183", name: "P V NARENDRA KUMAR", present: false },
{ roll: "185", name: "P NAGA RAVEENA", present: false },
{ roll: "186", name: "HARISH E", present: false },
{ roll: "187", name: "T SANJEEVA REDDY", present: false },
{ roll: "188", name: "KRISHNAN S", present: false },
{ roll: "189", name: "PAVITHRA Y", present: false },
{ roll: "190", name: "KOLLA PRAGATHI", present: false },
{ roll: "191", name: "SRAVAN", present: false },
{ roll: "192", name: "K CHANDRU", present: false },
{ roll: "193", name: "RAJESH M", present: false },
{ roll: "194", name: "HRITHIK MOZI S", present: false },
{ roll: "195", name: "K DIYASUGAN", present: false },
{ roll: "196", name: "VISHNU SHARATH P", present: false },
{ roll: "266", name: "SHUVAM NUPENE", present: false },
{ roll: "267", name: "ACHYUT GHIMIRE", present: false },
{ roll: "270", name: "K HARIHARAN", present: false }
];


window.onload = function () {
    loadStudents();
    loadRollButtons();
};

// Load attendance for selected date
function loadAttendanceByDate() {

    let date = document.getElementById("attendanceDate").value;
    if (!date) return;

    let savedData = localStorage.getItem("attendance_" + date);

    if (savedData) {
        students = JSON.parse(savedData);
    } else {
        // reset attendance for new date
        students.forEach(s => s.present = false);
    }

    refreshTable();
    refreshRollButtons();
}

function saveAttendance() {
    let date = document.getElementById("attendanceDate").value;
    if (!date) return;

    localStorage.setItem("attendance_" + date, JSON.stringify(students));
}

function loadStudents() {
    refreshTable();
}

function loadRollButtons() {
    refreshRollButtons();
}

function refreshTable() {
    let table = document.getElementById("studentTable");

    // remove old rows
    table.innerHTML = `
        <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Status</th>
        </tr>
    `;

    students.forEach((student, index) => {
        let row = table.insertRow();
        row.id = "row-" + index;

        row.insertCell(0).innerText = student.roll;
        row.insertCell(1).innerText = student.name;

        let statusCell = row.insertCell(2);
        statusCell.innerText = student.present ? "Present" : "Absent";

        if (student.present) {
            row.style.backgroundColor = "#c8f7c5";
        }

        row.onclick = function () {
            toggleAttendance(index);
        };
    });
}

function refreshRollButtons() {
    let container = document.getElementById("rollContainer");
    container.innerHTML = "";

    students.forEach((student, index) => {
        let btn = document.createElement("button");
        btn.innerText = student.roll;
        btn.className = "rollBtn";
        btn.id = "rollBtn-" + index;

        if (student.present) {
            btn.style.backgroundColor = "#4CAF50";
            btn.style.color = "white";
        }

        btn.onclick = function () {
            toggleAttendance(index);
        };

        container.appendChild(btn);
    });
}

function toggleAttendance(index) {
    students[index].present = !students[index].present;

    saveAttendance();
    refreshTable();
    refreshRollButtons();
}

function showAbsentees() {
    let absentList = document.getElementById("absentList");
    absentList.innerHTML = "";

    let date = document.getElementById("attendanceDate").value;
    let hour = document.getElementById("classHour").value;

    if (!date || !hour) {
        alert("Enter date and hour first");
        return;
    }

    let title = document.createElement("li");
    title.textContent = "CSE-4C ABSENTEES";
    title.style.fontWeight = "bold";
    absentList.appendChild(title);

    let header = document.createElement("li");
    header.textContent = "Date: " + date + " | Class: " + hour;
    absentList.appendChild(header);

    students.forEach(student => {
        if (!student.present) {
            let li = document.createElement("li");
            li.textContent = student.roll + " - " + student.name;
            absentList.appendChild(li);
        }
    });
}

function copyAbsentees() {
    let listItems = document.querySelectorAll("#absentList li");
    let textToCopy = "";

    listItems.forEach(item => {
        textToCopy += item.textContent + "\n";
    });

    navigator.clipboard.writeText(textToCopy)
        .then(() => alert("Copied successfully"));
}
