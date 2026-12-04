export const getTeachers = () => {
  const data = localStorage.getItem("teachers");
  return data ? JSON.parse(data) : [];
};

export const saveTeachers = (teachers) => {
  localStorage.setItem(
    "teachers",
    JSON.stringify(teachers)
  );
};

export const addTeacher = (teacher) => {
  const teachers = getTeachers();

  teachers.push({
    id: crypto.randomUUID(),
    ...teacher,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  saveTeachers(teachers);
};

export const updateTeacher = (id, updatedTeacher) => {
  const teachers = getTeachers();

  const updated = teachers.map((teacher) =>
    teacher.id === id
      ? {
          ...teacher,
          ...updatedTeacher,
          updatedAt: new Date().toISOString(),
        }
      : teacher
  );

  saveTeachers(updated);
};

export const deleteTeacher = (id) => {
  const teachers = getTeachers();

  const filtered = teachers.filter(
    (teacher) => teacher.id !== id
  );

  saveTeachers(filtered);
};

export const getTeacherById = (id) => {
  return getTeachers().find(
    (teacher) => teacher.id === id
  );
};

export const clearTeachers = () => {
  localStorage.removeItem("teachers");
};