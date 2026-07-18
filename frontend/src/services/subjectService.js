export const getSubjects = () => {
  const data = localStorage.getItem("subjects");
  return data ? JSON.parse(data) : [];
};

export const saveSubjects = (subjects) => {
  localStorage.setItem(
    "subjects",
    JSON.stringify(subjects)
  );
};

export const addSubject = (subject) => {
  const subjects = getSubjects();

  subjects.push({
    ...subject,
    createdAt: new Date().toISOString(),
  });

  saveSubjects(subjects);
};

export const deleteSubject = (index) => {
  const subjects = getSubjects();

  subjects.splice(index, 1);

  saveSubjects(subjects);
};