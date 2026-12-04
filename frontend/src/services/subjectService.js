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
    id: crypto.randomUUID(),
    ...subject,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  saveSubjects(subjects);
};

export const updateSubject = (id, updatedSubject) => {
  const subjects = getSubjects();

  const updated = subjects.map((subject) =>
    subject.id === id
      ? {
          ...subject,
          ...updatedSubject,
          updatedAt: new Date().toISOString(),
        }
      : subject
  );

  saveSubjects(updated);
};

export const deleteSubject = (id) => {
  const subjects = getSubjects();

  const filtered = subjects.filter(
    (subject) => subject.id !== id
  );

  saveSubjects(filtered);
};

export const getSubjectById = (id) => {
  return getSubjects().find(
    (subject) => subject.id === id
  );
};

export const clearSubjects = () => {
  localStorage.removeItem("subjects");
};