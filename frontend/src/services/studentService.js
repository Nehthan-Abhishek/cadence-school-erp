const STORAGE_KEY = "students";

const generateId = () => {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  );
};

export const getStudents = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
};

export const saveStudents = (students) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(students)
  );
};

export const addStudent = (student) => {
  const students = getStudents();

  students.push({
    id: generateId(),
    ...student,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  saveStudents(students);
};

export const updateStudent = (id, updatedData) => {
  const students = getStudents();

  const updated = students.map((student) =>
    student.id === id
      ? {
          ...student,
          ...updatedData,
          updatedAt: new Date().toISOString(),
        }
      : student
  );

  saveStudents(updated);
};

export const deleteStudent = (id) => {
  const students = getStudents().filter(
    (student) => student.id !== id
  );

  saveStudents(students);
};

export const getStudentById = (id) => {
  return getStudents().find(
    (student) => student.id === id
  );
};

// Class + section are stored together for quick attendance lookups
export const getClassKey = (className, section) => {
  return `${className}-${section}`;
};

export const getStudentsByClass = (className, section) => {
  return getStudents().filter(
    (student) =>
      student.className === className &&
      student.section === section
  );
};

export const clearStudents = () => {
  localStorage.removeItem(STORAGE_KEY);
};
