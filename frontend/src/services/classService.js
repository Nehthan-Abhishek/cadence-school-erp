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

// Generate Temporary ID
const generateId = () => {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  );
};

// Add Class
export const addClass = (newClass) => {
  const classes = getClasses();

  classes.push({
    id: generateId(),
    ...newClass,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  saveClasses(classes);
};

// Update Class
export const updateClass = (id, updatedData) => {
  const classes = getClasses();

  const updatedClasses = classes.map((cls) =>
    cls.id === id
      ? {
          ...cls,
          ...updatedData,
          updatedAt: new Date().toISOString(),
        }
      : cls
  );

  saveClasses(updatedClasses);
};

// Delete Class
export const deleteClass = (id) => {
  const classes = getClasses();

  const filtered = classes.filter(
    (cls) => cls.id !== id
  );

  saveClasses(filtered);
};

// Get Class By ID
export const getClassById = (id) => {
  return getClasses().find(
    (cls) => cls.id === id
  );
};

// Clear All Classes
export const clearClasses = () => {
  localStorage.removeItem("classes");
};