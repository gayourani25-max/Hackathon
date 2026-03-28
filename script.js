const markBtn = document.getElementById("markBtn");
const studentName = document.getElementById("studentName");
const rollNumber = document.getElementById("rollNumber");
const className = document.getElementById("className");

const statusText = document.getElementById("statusText");
const statusDate = document.getElementById("statusDate");
const statusTime = document.getElementById("statusTime");
const attendanceTable = document.getElementById("attendanceTable");

const totalStudents = document.getElementById("totalStudents");
const presentToday = document.getElementById("presentToday");
const absentToday = document.getElementById("absentToday");
const attendancePercent = document.getElementById("attendancePercent");

const CLASS_STRENGTH = 50;
let attendanceData = JSON.parse(localStorage.getItem("attendanceData")) || [];

displayAttendance();
updateSummary();

markBtn.addEventListener("click", () => {
  const name = studentName.value.trim();
  const roll = rollNumber.value.trim();
  const studentClass = className.value.trim();

  if (!name || !roll || !studentClass) {
    alert("Please fill all details first!");
    return;
  }

  const now = new Date();
  const date = now.toLocaleDateString("en-GB");
  const time = now.toLocaleTimeString();

  if (attendanceData.some(student => student.roll === roll && student.date === date)) {
    alert("Attendance already marked today!");
    return;
  }

  attendanceData.push({ name, roll, studentClass, date, time, status: "Present" });
  localStorage.setItem("attendanceData", JSON.stringify(attendanceData));

  statusText.textContent = "Present";
  statusDate.textContent = date;
  statusTime.textContent = time;

  displayAttendance();
  updateSummary();

  studentName.value = "";
  rollNumber.value = "";
  className.value = "";

  alert("Attendance Marked Successfully!");
});

function displayAttendance() {
  attendanceTable.innerHTML = attendanceData.map((student, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${student.name}</td>
      <td>${student.roll}</td>
      <td>${student.studentClass}</td>
      <td>${student.date}</td>
      <td>${student.time}</td>
      <td><span class="present">${student.status}</span></td>
    </tr>
  `).join("");
}

function updateSummary() {
  const today = new Date().toLocaleDateString("en-GB");
  const presentCount = attendanceData.filter(student => student.date === today).length;
  const absentCount = CLASS_STRENGTH - presentCount;
  const percentage = ((presentCount / CLASS_STRENGTH) * 100).toFixed(0);

  totalStudents.textContent = CLASS_STRENGTH;
  presentToday.textContent = presentCount;
  absentToday.textContent = absentCount >= 0 ? absentCount : 0;
  attendancePercent.textContent = percentage + "%";
}