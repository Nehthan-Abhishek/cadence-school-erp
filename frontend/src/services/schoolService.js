export const saveSchoolData = (data) => {
  const schoolData = {
    id: data.id || crypto.randomUUID(),
    ...data,
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    "schoolData",
    JSON.stringify(schoolData)
  );

  return schoolData;
};

export const getSchoolData = () => {
  const data = localStorage.getItem("schoolData");
  return data ? JSON.parse(data) : null;
};

export const updateSchoolData = (updatedData) => {
  const existing = getSchoolData();

  if (!existing) return null;

  const merged = {
    ...existing,
    ...updatedData,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    "schoolData",
    JSON.stringify(merged)
  );

  return merged;
};

export const hasSchoolData = () => {
  return getSchoolData() !== null;
};

export const clearSchoolData = () => {
  localStorage.removeItem("schoolData");
};