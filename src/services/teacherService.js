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
    ...teacher,
    createdAt: new Date().toISOString(),
  });

  saveTeachers(teachers);
};

export const deleteTeacher = (index) => {
  const teachers = getTeachers();

  teachers.splice(index, 1);

  saveTeachers(teachers);
};