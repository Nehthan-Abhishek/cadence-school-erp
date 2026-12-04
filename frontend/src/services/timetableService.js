import { getClasses } from "./classService";
import { getSubjects } from "./subjectService";
import { getTeachers } from "./teacherService";
import { getGroups } from "./groupService";
import { getSchoolSettings } from "./schoolSettingsService";

/*
|--------------------------------------------------------------------------
| Storage
|--------------------------------------------------------------------------
*/

const TIMETABLE_KEY = "generatedTimetable";

/*
|--------------------------------------------------------------------------
| Days
|--------------------------------------------------------------------------
*/

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

const timeToMinutes = (time) => {
  if (!time) return 0;

  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
};

const minutesToTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(
    2,
    "0"
  )}`;
};

/*
|--------------------------------------------------------------------------
| Build periods
|--------------------------------------------------------------------------
|
| Example:
|
| School: 08:30 - 16:00
| Duration: 45 minutes
|
| Breaks are removed from the teaching periods.
|
|--------------------------------------------------------------------------
*/

const buildPeriods = (settings) => {
  const periods = [];

  const start = timeToMinutes(settings.schoolStartTime);
  const end = timeToMinutes(settings.schoolEndTime);

  const duration = Number(settings.periodDuration || 45);

  const breaks = Array.isArray(settings.breaks)
    ? settings.breaks
    : [];

  let current = start;
  let periodNumber = 1;

  while (current + duration <= end) {
    const periodStart = current;
    const periodEnd = current + duration;

    /*
    |--------------------------------------------------------------------------
    | Check whether this period overlaps a break
    |--------------------------------------------------------------------------
    */

    const overlappingBreak = breaks.find((breakItem) => {
      if (!breakItem.time) return false;

      const breakStart = timeToMinutes(breakItem.time);
      const breakDuration = Number(breakItem.duration || 0);
      const breakEnd = breakStart + breakDuration;

      return (
        periodStart < breakEnd &&
        periodEnd > breakStart
      );
    });

    if (overlappingBreak) {
      const breakStart = timeToMinutes(
        overlappingBreak.time
      );

      const breakDuration = Number(
        overlappingBreak.duration || 0
      );

      const breakEnd = breakStart + breakDuration;

      periods.push({
        id: `break-${breakStart}`,
        type: "break",
        name: overlappingBreak.name || "Break",
        startTime: minutesToTime(breakStart),
        endTime: minutesToTime(breakEnd),
      });

      current = breakEnd;
      continue;
    }

    periods.push({
      id: `period-${periodNumber}`,
      type: "period",
      number: periodNumber,
      startTime: minutesToTime(periodStart),
      endTime: minutesToTime(periodEnd),
    });

    periodNumber += 1;
    current = periodEnd;
  }

  /*
  |--------------------------------------------------------------------------
  | Add extended classes
  |--------------------------------------------------------------------------
  */

  if (
    settings.extendedClassesEnabled &&
    settings.extendedStartTime &&
    settings.extendedEndTime
  ) {
    let extendedCurrent = timeToMinutes(
      settings.extendedStartTime
    );

    const extendedEnd = timeToMinutes(
      settings.extendedEndTime
    );

    const duration = Number(
      settings.periodDuration || 45
    );

    while (
      extendedCurrent + duration <= extendedEnd
    ) {
      periods.push({
        id: `extended-${periodNumber}`,
        type: "period",
        number: periodNumber,
        extended: true,
        startTime: minutesToTime(extendedCurrent),
        endTime: minutesToTime(
          extendedCurrent + duration
        ),
      });

      periodNumber += 1;
      extendedCurrent += duration;
    }
  }

  return periods;
};

/*
|--------------------------------------------------------------------------
| Get working days
|--------------------------------------------------------------------------
*/

const getWorkingDays = (settings) => {
  if (
    Array.isArray(settings.workingDays) &&
    settings.workingDays.length
  ) {
    return ALL_DAYS.filter((day) =>
      settings.workingDays.includes(day)
    );
  }

  return [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];
};

/*
|--------------------------------------------------------------------------
| Find teacher for subject + class
|--------------------------------------------------------------------------
*/

const findTeacher = (
  teachers,
  subjectName,
  className,
  teacherLoad
) => {
  const possibleTeachers = teachers.filter(
    (teacher) => {
      const teacherSubjects = Array.isArray(
        teacher.subjects
      )
        ? teacher.subjects
        : teacher.subject
        ? [teacher.subject]
        : [];

      const teacherClasses = Array.isArray(
        teacher.classes
      )
        ? teacher.classes
        : teacher.classes
        ? [teacher.classes]
        : [];

      const teachesSubject =
        teacherSubjects.includes(subjectName);

      const teachesClass =
        teacherClasses.length === 0 ||
        teacherClasses.includes(className);

      return teachesSubject && teachesClass;
    }
  );

  if (possibleTeachers.length === 0) {
    return null;
  }

  /*
  |--------------------------------------------------------------------------
  | Select teacher with lowest workload
  |--------------------------------------------------------------------------
  */

  possibleTeachers.sort((a, b) => {
    const loadA = teacherLoad[a.id] || 0;
    const loadB = teacherLoad[b.id] || 0;

    return loadA - loadB;
  });

  return possibleTeachers[0];
};

/*
|--------------------------------------------------------------------------
| Check teacher conflict
|--------------------------------------------------------------------------
*/

const hasTeacherConflict = (
  timetable,
  teacherId,
  day,
  periodId
) => {
  return timetable.some(
    (entry) =>
      entry.teacherId === teacherId &&
      entry.day === day &&
      entry.periodId === periodId
  );
};

/*
|--------------------------------------------------------------------------
| Check class conflict
|--------------------------------------------------------------------------
*/

const hasClassConflict = (
  timetable,
  classId,
  day,
  periodId
) => {
  return timetable.some(
    (entry) =>
      entry.classId === classId &&
      entry.day === day &&
      entry.periodId === periodId
  );
};

/*
|--------------------------------------------------------------------------
| Count teacher daily periods
|--------------------------------------------------------------------------
*/

const getTeacherDailyLoad = (
  timetable,
  teacherId,
  day
) => {
  return timetable.filter(
    (entry) =>
      entry.teacherId === teacherId &&
      entry.day === day
  ).length;
};

/*
|--------------------------------------------------------------------------
| Count consecutive periods
|--------------------------------------------------------------------------
*/

const getConsecutiveCount = (
  timetable,
  teacherId,
  classId,
  day,
  periodNumber
) => {
  let count = 0;

  for (let i = periodNumber - 1; i >= 1; i--) {
    const exists = timetable.some(
      (entry) =>
        entry.day === day &&
        entry.periodNumber === i &&
        (
          entry.teacherId === teacherId ||
          entry.classId === classId
        )
    );

    if (!exists) break;

    count++;
  }

  return count;
};

/*
|--------------------------------------------------------------------------
| Main Generator
|--------------------------------------------------------------------------
*/

export const generateTimetable = () => {
  const settings = getSchoolSettings();

  if (!settings) {
    throw new Error(
      "School settings have not been configured."
    );
  }

  const classes = getClasses();
  const subjects = getSubjects();
  const teachers = getTeachers();
  const groups = getGroups();

  if (classes.length === 0) {
    throw new Error(
      "No classes found. Add classes before generating the timetable."
    );
  }

  if (subjects.length === 0) {
    throw new Error(
      "No subjects found. Add subjects before generating the timetable."
    );
  }

  if (teachers.length === 0) {
    throw new Error(
      "No teachers found. Add teachers before generating the timetable."
    );
  }

  const workingDays = getWorkingDays(settings);

  const periods = buildPeriods(settings);

  const teachingPeriods = periods.filter(
    (period) => period.type === "period"
  );

  if (teachingPeriods.length === 0) {
    throw new Error(
      "No teaching periods could be created. Check your school timings."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Generated timetable
  |--------------------------------------------------------------------------
  */

  const timetable = [];

  /*
  |--------------------------------------------------------------------------
  | Teacher workload
  |--------------------------------------------------------------------------
  */

  const teacherLoad = {};

  teachers.forEach((teacher) => {
    teacherLoad[teacher.id] = 0;
  });

  /*
  |--------------------------------------------------------------------------
  | Statistics
  |--------------------------------------------------------------------------
  */

  let requiredLessons = 0;
  let generatedLessons = 0;

  const conflicts = [];

  /*
  |--------------------------------------------------------------------------
  | Generate each class
  |--------------------------------------------------------------------------
  */

  classes.forEach((classItem) => {
    subjects.forEach((subject) => {
      const periodsRequired = Number(
        subject.periodsPerWeek || 0
      );

      if (periodsRequired <= 0) {
        return;
      }

      requiredLessons += periodsRequired;

      /*
      |--------------------------------------------------------------------------
      | Find teacher
      |--------------------------------------------------------------------------
      */

      const classIdentifier = `${classItem.className}-${classItem.section}`;

      const teacher = findTeacher(
        teachers,
        subject.name,
        classIdentifier,
        teacherLoad
      );

      if (!teacher) {
        conflicts.push({
          type: "teacher",
          classId: classItem.id,
          className: classIdentifier,
          subject: subject.name,
          message: `No teacher found for ${subject.name} in ${classIdentifier}.`,
        });

        return;
      }

      let assigned = 0;

      /*
      |--------------------------------------------------------------------------
      | Try every day
      |--------------------------------------------------------------------------
      */

      for (const day of workingDays) {
        if (assigned >= periodsRequired) {
          break;
        }

        /*
        |--------------------------------------------------------------------------
        | Saturday half day
        |--------------------------------------------------------------------------
        */

        const availablePeriods =
          settings.saturdayHalfDay &&
          day === "Saturday"
            ? teachingPeriods.slice(
                0,
                Math.ceil(teachingPeriods.length / 2)
              )
            : teachingPeriods;

        for (const period of availablePeriods) {
          if (assigned >= periodsRequired) {
            break;
          }

          /*
          |--------------------------------------------------------------------------
          | Class conflict
          |--------------------------------------------------------------------------
          */

          if (
            hasClassConflict(
              timetable,
              classItem.id,
              day,
              period.id
            )
          ) {
            continue;
          }

          /*
          |--------------------------------------------------------------------------
          | Teacher conflict
          |--------------------------------------------------------------------------
          */

          if (
            hasTeacherConflict(
              timetable,
              teacher.id,
              day,
              period.id
            )
          ) {
            continue;
          }

          /*
          |--------------------------------------------------------------------------
          | Teacher maximum daily periods
          |--------------------------------------------------------------------------
          */

          const dailyTeacherLoad =
            getTeacherDailyLoad(
              timetable,
              teacher.id,
              day
            );

          const teacherLimit =
            Number(
              settings.maxPeriodsPerTeacher ||
                teacher.maxPeriods ||
                999
            );

          if (
            dailyTeacherLoad >= teacherLimit
          ) {
            continue;
          }

          /*
          |--------------------------------------------------------------------------
          | Consecutive-period restriction
          |--------------------------------------------------------------------------
          */

          const maxConsecutive = Number(
            settings.maxConsecutivePeriods || 999
          );

          const consecutiveCount =
            getConsecutiveCount(
              timetable,
              teacher.id,
              classItem.id,
              day,
              period.number
            );

          if (
            consecutiveCount >=
            maxConsecutive
          ) {
            continue;
          }

          /*
          |--------------------------------------------------------------------------
          | Create timetable entry
          |--------------------------------------------------------------------------
          */

          const entry = {
            id: crypto.randomUUID(),

            day,

            periodId: period.id,
            periodNumber: period.number,

            startTime: period.startTime,
            endTime: period.endTime,

            classId: classItem.id,
            className: classItem.className,
            section: classItem.section,

            subjectId: subject.id,
            subject: subject.name,
            category: subject.category,

            teacherId: teacher.id,
            teacher: teacher.name,

            extended: period.extended || false,

            createdAt:
              new Date().toISOString(),
          };

          timetable.push(entry);

          teacherLoad[teacher.id] =
            (teacherLoad[teacher.id] || 0) + 1;

          assigned++;
          generatedLessons++;
        }
      }

      /*
      |--------------------------------------------------------------------------
      | Could not schedule all required periods
      |--------------------------------------------------------------------------
      */

      if (assigned < periodsRequired) {
        conflicts.push({
          type: "schedule",
          classId: classItem.id,
          className: classIdentifier,
          subject: subject.name,
          required: periodsRequired,
          assigned,
          remaining:
            periodsRequired - assigned,

          message: `Could only schedule ${assigned}/${periodsRequired} periods of ${subject.name} for ${classIdentifier}.`,
        });
      }
    });
  });

  /*
  |--------------------------------------------------------------------------
  | Result
  |--------------------------------------------------------------------------
  */

  const result = {
    generatedAt:
      new Date().toISOString(),

    academicYear:
      settings.academicYear,

    workingDays,

    periods,

    timetable,

    statistics: {
      classes: classes.length,

      subjects: subjects.length,

      teachers: teachers.length,

      groups: groups.length,

      requiredLessons,

      generatedLessons,

      conflicts: conflicts.length,

      successful:
        conflicts.length === 0,
    },

    conflicts,
  };

  localStorage.setItem(
    TIMETABLE_KEY,
    JSON.stringify(result)
  );

  return result;
};

/*
|--------------------------------------------------------------------------
| Get generated timetable
|--------------------------------------------------------------------------
*/

export const getGeneratedTimetable = () => {
  const data =
    localStorage.getItem(TIMETABLE_KEY);

  return data ? JSON.parse(data) : null;
};

/*
|--------------------------------------------------------------------------
| Clear generated timetable
|--------------------------------------------------------------------------
*/

export const clearGeneratedTimetable = () => {
  localStorage.removeItem(TIMETABLE_KEY);
};

/*
|--------------------------------------------------------------------------
| Get timetable for a specific class
|--------------------------------------------------------------------------
*/

export const getClassTimetable = (
  classId
) => {
  const generated =
    getGeneratedTimetable();

  if (!generated) return [];

  return generated.timetable.filter(
    (entry) =>
      entry.classId === classId
  );
};

/*
|--------------------------------------------------------------------------
| Get timetable for a specific teacher
|--------------------------------------------------------------------------
*/

export const getTeacherTimetable = (
  teacherId
) => {
  const generated =
    getGeneratedTimetable();

  if (!generated) return [];

  return generated.timetable.filter(
    (entry) =>
      entry.teacherId === teacherId
  );
};