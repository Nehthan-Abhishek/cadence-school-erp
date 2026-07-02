export const getClasses = () => {
  const data = localStorage.getItem("classes");
  return data ? JSON.parse(data) : [];
};

export const saveClasses = (classes) => {
  localStorage.setItem(
    "classes",
    JSON.stringify(classes)
  );
};

export const addClass = (newClass) => {
  const classes = getClasses();

  classes.push({
    ...newClass,
    createdAt: new Date().toISOString(),
  });

  saveClasses(classes);
};

export const deleteClass = (index) => {
  const classes = getClasses();

  classes.splice(index, 1);

  saveClasses(classes);
};