const classes = [
  { id: "class_001", name: "Primary 4" },
  { id: "class_002", name: "Primary 5" },
];

const students = [
  {
    id: "STU001",
    fname: "John",
    lname: "Michael",
    classId: "class_001",
    status: "active",
  },

  {
    id: "STU002",
    fname: "Mary",
    lname: "James",
    classId: "class_001",
    status: "active",
  },

  {
    id: "STU003",
    fname: "Peter",
    lname: "David",
    classId: "class_002",
    status: "active",
  },

  {
    id: "STU004",
    fname: "Grace",
    lname: "Samuel",
    classId: "class_001",
    status: "inactive",
  },
];

const sessions = [
  { classId: "class_001", date: "2026-10-12", isFinalized: true },
  { classId: "class_001", date: "2026-10-13", isFinalized: true },
  { classId: "class_001", date: "2026-10-14", isFinalized: false },
  { classId: "class_001", date: "2026-10-15", isFinalized: true },
  { classId: "class_002", date: "2026-10-12", isFinalized: true },
];

const attendance = [
  {
    studentId: "STU001",
    classId: "class_001",
    date: "2026-10-12",
    isPresent: true,
  },
  {
    studentId: "STU001",
    classId: "class_001",
    date: "2026-10-13",
    isPresent: false,
  },
  {
    studentId: "STU001",
    classId: "class_001",
    date: "2026-10-14",
    isPresent: true,
  },
  {
    studentId: "STU001",
    classId: "class_001",
    date: "2026-10-15",
    isPresent: true,
  },
  {
    studentId: "STU002",
    classId: "class_001",
    date: "2026-10-12",
    isPresent: true,
  },
  {
    studentId: "STU002",
    classId: "class_001",
    date: "2026-10-13",
    isPresent: true,
  },

  {
    studentId: "STU002",
    classId: "class_001",
    date: "2026-10-15",
    isPresent: true,
  },
  {
    studentId: "STU003",
    classId: "class_002",
    date: "2026-10-12",
    isPresent: true,
  },
];
// get student function test

function getStudentsByClass(classId) {
  return students.filter((student) => {
    return student.classId === classId && student.status === "active";
  });
}
// get finalized date function
function getFinalizedDates(classId) {
  // returns an array of date strings, finalized sessions only
  return sessions
    .filter((session) => {
      return session.classId === classId && session.isFinalized === true;
    })
    .map((session) => session.date);
}

// count present day function
function countPresentDays(student_id, class_id) {
  const finalizedDate = getFinalizedDates(class_id);
  const presentRows = attendance.filter((row) => {
    return (
      row.studentId === student_id &&
      row.classId === class_id &&
      row.isPresent === true &&
      finalizedDate.includes(row.date)
    );
  });
  return presentRows.length;
}

// get attendance percent function
function getAttendancePercent(studentID, classId) {
  const finalizedDates = getFinalizedDates(classId);
  if (finalizedDates.length === 0) {
    return null;
  } else {
    const attendancePercent =
      (countPresentDays(studentID, classId) / finalizedDates.length) * 100;
    return Number(attendancePercent.toFixed(2));
  }
}

function isDayFinalized(classId, date) {
  return sessions.some((s) => {
    return s.classId === classId && s.date === date && s.isFinalized === true;
  });
}

function setMark(studentId, classId, date, isPresent) {
  const finalizedDay = isDayFinalized(classId, date);
  if (finalizedDay) {
    console.log("ATTENDANCE HAS BEEN FINALIZED AND CANNOT BE CHANGED");
    return;
  }

  const existingIndex = attendance.findIndex((row) => {
    return (
      row.studentId === studentId &&
      row.classId === classId &&
      row.date === date
    );
  });

  if (existingIndex === -1) {
    // rule 1: no record yet → create one
    attendance.push({ studentId, classId, date, isPresent });
  } else if (attendance[existingIndex].isPresent === isPresent) {
    // rule 2: same status tapped again → remove it (back to unmarked)
    attendance.splice(existingIndex, 1);
  } else {
    // rule 3: opposite status → update the existing record
    attendance[existingIndex].isPresent = isPresent;
  }

  console.log(attendance);
}

// helper function to be used in attendance.js
function getClassById(id) {
  const classArrays = classes;
  return classArrays.find((classArray) => {
    return classArray.id === id;
  });
}

// console.log(getClassById("class_001"))



// TESTING FUNCTIONS.

// console.log(getAttendancePercent("STU001", "class_001"));
// console.log(getAttendancePercent("STU002", "class_001"));
// console.log(getAttendancePercent("STU001", "class_999"));

// console.log(countPresentDays("STU003", "class_002"));

// setMark("STU001", "class_001", "2026-10-20", true);
// setMark("STU001", "class_001", "2026-10-20", false);
// setMark("STU001", "class_001", "2026-10-20", false);
// setMark("STU001", "class_001", "2026-10-20", true);

// // console.log(getFinalizedDates("class_001"));
// // console.log(getStudentsByClass("class_001"));

// data.js, add at the bottom
export { classes, students, getStudentsByClass, getClassById };
