import { getClassById, getStudentsByClass } from "./data.js";

const params = new URLSearchParams(location.search);
const classId = params.get("classId");

const titleEl = document.querySelector("#class-title");
const messageEl = document.querySelector("#message");
const studentListEl = document.querySelector("#student-list");

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // watch the +1
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const selectedDate = getTodayString();

function renderPage() {
  const cls = getClassById(classId); // look up the class

  if (!cls) {
    messageEl.textContent = `Date: ${selectedDate} \n 
      class not found. Go back and choose a class from the list.`; // put a message in messageEl
    return; // stop here
  }

  messageEl.textContent = `Date: ${selectedDate} welcome to ${cls.name}`;

  titleEl.textContent = `Attendance , ${cls.name}`; // "Attendance, Primary 4"

  const students = getStudentsByClass(cls.id);

  if (students.length === 0) {
    messageEl.textContent = " No Active Student at the moment. ";
    return;
  }

  students.forEach((student) => {
    const studentLists = document.createElement("li");
    studentLists.classList.add("student-row");
    studentLists.dataset.studentId = student.id;

    studentLists.textContent = `${student.fname}  ${student.lname}`;

    studentListEl.appendChild(studentLists);
    console.log(selectedDate);
  });
}

renderPage();
