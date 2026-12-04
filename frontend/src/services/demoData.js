import { getTeachers, saveTeachers } from "./teacherService";
import { getSubjects, saveSubjects } from "./subjectService";
import { getClasses, saveClasses } from "./classService";
import { getStudents, saveStudents } from "./studentService";
import { getGroups, saveGroups } from "./groupService";
import {
  getSchoolSettings,
  saveSchoolSettings,
} from "./schoolSettingsService";
import {
  ATTENDANCE_STATUS,
  getAttendanceRecords,
  saveAttendance,
} from "./attendanceService";
import {
  clearGeneratedTimetable,
  generateTimetable,
  getGeneratedTimetable,
} from "./timetableService";

const DEMO_FLAG_KEY = "cadenceDemoInitialized";

const STORAGE_KEYS = [
  "teachers",
  "subjects",
  "classes",
  "students",
  "groups",
  "attendance",
];

const makeId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return (
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 10)
  );
};

/* -------------------------------------------------------------------------
| Demo content
| ----------------------------------------------------------------------- */

const SUBJECTS = [
  { name: "Mathematics", category: "Core", periodsPerWeek: 6 },
  { name: "Science", category: "Core", periodsPerWeek: 5 },
  { name: "English", category: "Language", periodsPerWeek: 6 },
  { name: "Social Science", category: "Core", periodsPerWeek: 4 },
  { name: "Computer Science", category: "Elective", periodsPerWeek: 3 },
  { name: "Physical Education", category: "Activity", periodsPerWeek: 2 },
];

const TEACHERS = [
  { name: "Ananya Rao", subjects: ["Mathematics"], maxPeriods: 8 },
  { name: "Kavya Sharma", subjects: ["Mathematics"], maxPeriods: 8 },
  { name: "Vikram Menon", subjects: ["Science"], maxPeriods: 8 },
  { name: "Rohan Mehta", subjects: ["Science"], maxPeriods: 8 },
  { name: "Priya Nair", subjects: ["English"], maxPeriods: 8 },
  { name: "Nithya Pillai", subjects: ["English"], maxPeriods: 8 },
  { name: "Arjun Iyer", subjects: ["Social Science"], maxPeriods: 8 },
  { name: "Meera Krishnan", subjects: ["Computer Science"], maxPeriods: 8 },
  { name: "Rahul Deshpande", subjects: ["Physical Education"], maxPeriods: 8 },
];

const CLASSES = [
  { className: "6", section: "A", boys: 12, girls: 8 },
  { className: "6", section: "B", boys: 11, girls: 9 },
  { className: "7", section: "A", boys: 10, girls: 10 },
  { className: "8", section: "A", boys: 9, girls: 11 },
  { className: "9", section: "A", boys: 12, girls: 8 },
  { className: "10", section: "A", boys: 10, girls: 10 },
];

const GROUPS = [
  {
    name: "Middle School Core",
    subjects: ["Mathematics", "Science", "English", "Social Science"],
  },
  {
    name: "Science Stream",
    subjects: ["Mathematics", "Science", "Computer Science", "English"],
  },
  {
    name: "Commerce Stream",
    subjects: ["English", "Social Science", "Computer Science", "Mathematics"],
  },
];

const MALE_NAMES = [
  "Aarav",
  "Vihaan",
  "Aditya",
  "Arjun",
  "Rohan",
  "Karan",
  "Ishaan",
  "Kabir",
  "Ved",
  "Yash",
  "Aryan",
  "Siddharth",
  "Dhruv",
  "Pranav",
  "Nithin",
  "Hari",
  "Rishabh",
  "Dev",
  "Manav",
  "Tejas",
  "Nikhil",
  "Sameer",
  "Abhinav",
  "Rudra",
];

const FEMALE_NAMES = [
  "Aadhya",
  "Diya",
  "Ananya",
  "Ishita",
  "Kavya",
  "Meera",
  "Nithya",
  "Priya",
  "Riya",
  "Sara",
  "Shreya",
  "Tanvi",
  "Trisha",
  "Vanya",
  "Aditi",
  "Bhavya",
  "Charul",
  "Devika",
  "Gauri",
  "Ira",
  "Janani",
  "Laya",
  "Mitali",
  "Nandini",
];

const LAST_NAMES = [
  "Sharma",
  "Verma",
  "Iyer",
  "Nair",
  "Menon",
  "Reddy",
  "Gupta",
  "Pillai",
  "Krishnan",
  "Deshpande",
  "Joshi",
  "Kulkarni",
  "Mehta",
  "Patel",
  "Bansal",
  "Kulkarni",
];

const DEFAULT_SETTINGS = {
  academicYear: "2026-2027",
  streamStartClass: "11",

  schoolStartTime: "08:00",
  schoolEndTime: "14:30",
  periodDuration: 45,

  workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],

  extendedClassesEnabled: false,
  extendedStartTime: "14:30",
  extendedEndTime: "16:00",

  maxPeriodsPerTeacher: 8,
  maxConsecutivePeriods: 3,

  allowDoubleLabs: true,
  saturdayHalfDay: false,

  breaks: [{ time: "10:30", duration: 15 }],
};

/* -------------------------------------------------------------------------
| Helpers
| ----------------------------------------------------------------------- */

const buildSubjects = (now) =>
  SUBJECTS.map((subject) => ({
    id: makeId(),
    ...subject,
    teacher:
      TEACHERS.find((teacher) =>
        teacher.subjects.includes(subject.name)
      )?.name || "",
    createdAt: now,
    updatedAt: now,
  }));

const buildTeachers = (now) =>
  TEACHERS.map((teacher) => ({
    id: makeId(),
    ...teacher,
    classes: [],
    createdAt: now,
    updatedAt: now,
  }));

const buildClasses = (now) =>
  CLASSES.map((item) => ({
    id: makeId(),
    ...item,
    totalStudents: item.boys + item.girls,
    createdAt: now,
    updatedAt: now,
  }));

const buildStudents = (classes, now) => {
  const students = [];
  let maleIndex = 0;
  let femaleIndex = 0;
  let sequence = 1;

  classes.forEach((item) => {
    const groups = [
      { count: item.boys, gender: "MALE" },
      { count: item.girls, gender: "FEMALE" },
    ];

    groups.forEach(({ count, gender }) => {
      for (let index = 0; index < count; index += 1) {
        const firstName =
          gender === "MALE"
            ? MALE_NAMES[maleIndex++ % MALE_NAMES.length]
            : FEMALE_NAMES[femaleIndex++ % FEMALE_NAMES.length];

        const lastName =
          LAST_NAMES[sequence % LAST_NAMES.length];

        students.push({
          id: makeId(),
          firstName,
          lastName,
          admissionNumber: `ADM-2026-${String(sequence).padStart(
            3,
            "0"
          )}`,
          className: item.className,
          section: item.section,
          gender,
          guardianName:
            (gender === "MALE" ? "Mr. " : "Mrs. ") + lastName,
          phone: `+91 ${9000000000 + sequence}`,
          status: "ACTIVE",
          createdAt: now,
          updatedAt: now,
        });

        sequence += 1;
      }
    });
  });

  return students;
};

const buildGroups = (now) =>
  GROUPS.map((group) => ({
    id: makeId(),
    ...group,
    createdAt: now,
    updatedAt: now,
  }));

const recentWeekdays = (count) => {
  const dates = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  while (dates.length < count) {
    const day = cursor.getDay();

    if (day !== 0 && day !== 6) {
      dates.push(cursor.toISOString().slice(0, 10));
    }

    cursor.setDate(cursor.getDate() - 1);
  }

  return dates.reverse();
};

const seedAttendance = (classes, students) => {
  const dates = recentWeekdays(3);

  classes.forEach((item) => {
    const classStudents = students.filter(
      (student) =>
        student.className === item.className &&
        student.section === item.section
    );

    dates.forEach((date) => {
      const statuses = {};

      classStudents.forEach((student, index) => {
        if (index % 13 === 0) {
          statuses[student.id] = ATTENDANCE_STATUS.ABSENT;
        } else if (index % 9 === 0) {
          statuses[student.id] = ATTENDANCE_STATUS.LATE;
        } else {
          statuses[student.id] = ATTENDANCE_STATUS.PRESENT;
        }
      });

      saveAttendance({
        classKey: `${item.className}::${item.section}`,
        className: item.className,
        section: item.section,
        date,
        statuses,
      });
    });
  });
};

/* -------------------------------------------------------------------------
| Public API
| ----------------------------------------------------------------------- */

export const hasDemoRun = () => {
  return localStorage.getItem(DEMO_FLAG_KEY) === "true";
};

export const hasDemoData = () => {
  return (
    getTeachers().length > 0 ||
    getSubjects().length > 0 ||
    getClasses().length > 0 ||
    getStudents().length > 0 ||
    getGroups().length > 0
  );
};

/**
 * Fills every module with realistic sample records.
 *
 * By default it only runs once, and only when the workspace is empty, so
 * real data is never overwritten. Pass { force: true } from the settings
 * page to replace the current lists with a fresh demo set.
 */
export const seedDemoData = ({ force = false } = {}) => {
  if (typeof window === "undefined") return false;

  if (!force && hasDemoRun()) return false;

  if (!force && hasDemoData()) {
    localStorage.setItem(DEMO_FLAG_KEY, "true");
    return false;
  }

  const now = new Date().toISOString();

  if (force) {
    clearGeneratedTimetable();
  }

  const subjects = buildSubjects(now);
  const teachers = buildTeachers(now);
  const classes = buildClasses(now);
  const students = buildStudents(classes, now);
  const groups = buildGroups(now);

  saveSubjects(subjects);
  saveTeachers(teachers);
  saveClasses(classes);
  saveStudents(students);
  saveGroups(groups);

  if (!getSchoolSettings()) {
    saveSchoolSettings(DEFAULT_SETTINGS);
  }

  if (getAttendanceRecords().length === 0) {
    seedAttendance(classes, students);
  }

  // A generated timetable makes the dashboard and timetable views feel
  // real on a first visit. Failure here is harmless: the user can still
  // press Generate Timetable once their own data is in place.
  if (getSchoolSettings() && !getGeneratedTimetable()) {
    try {
      generateTimetable();
    } catch {
      // Keep the seeded records even if scheduling cannot complete.
    }
  }

  localStorage.setItem(DEMO_FLAG_KEY, "true");

  return true;
};

/**
 * Removes every demo list but keeps the school registration and settings.
 * Auto-seeding will not run again until sample data is loaded explicitly.
 */
export const clearDemoData = () => {
  STORAGE_KEYS.forEach((key) => {
    localStorage.removeItem(key);
  });

  clearGeneratedTimetable();
  localStorage.setItem(DEMO_FLAG_KEY, "true");
};
