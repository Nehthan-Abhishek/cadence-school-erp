const STORAGE_KEY = "attendance";

export const ATTENDANCE_STATUS = {
  PRESENT: "PRESENT",
  ABSENT: "ABSENT",
  LATE: "LATE",
};

const generateId = () => {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  );
};

export const getAttendanceRecords = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
};

const saveAttendanceRecords = (records) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(records)
  );
};

// One record per class + date, holding a status for every student
export const getAttendance = (classKey, date) => {
  return getAttendanceRecords().find(
    (record) =>
      record.classKey === classKey &&
      record.date === date
  );
};

export const saveAttendance = ({
  classKey,
  className,
  section,
  date,
  statuses,
}) => {
  const records = getAttendanceRecords();

  const existingIndex = records.findIndex(
    (record) =>
      record.classKey === classKey &&
      record.date === date
  );

  const record = {
    id:
      existingIndex >= 0
        ? records[existingIndex].id
        : generateId(),
    classKey,
    className,
    section,
    date,
    statuses,
    updatedAt: new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    records[existingIndex] = record;
  } else {
    records.push({
      ...record,
      createdAt: new Date().toISOString(),
    });
  }

  saveAttendanceRecords(records);

  return record;
};

export const getClassAttendance = (classKey) => {
  return getAttendanceRecords().filter(
    (record) => record.classKey === classKey
  );
};

export const getAttendanceSummary = () => {
  const totals = {
    PRESENT: 0,
    ABSENT: 0,
    LATE: 0,
    sessions: 0,
  };

  getAttendanceRecords().forEach((record) => {
    totals.sessions += 1;

    Object.values(record.statuses || {}).forEach((status) => {
      if (totals[status] !== undefined) {
        totals[status] += 1;
      }
    });
  });

  return totals;
};

export const clearAttendance = () => {
  localStorage.removeItem(STORAGE_KEY);
};
