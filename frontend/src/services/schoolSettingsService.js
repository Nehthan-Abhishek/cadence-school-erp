export const getSchoolSettings = () => {
  const data = localStorage.getItem("schoolSettings");
  return data ? JSON.parse(data) : null;
};

export const saveSchoolSettings = (settings) => {
  const updatedSettings = {
    ...settings,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    "schoolSettings",
    JSON.stringify(updatedSettings)
  );
};

export const updateSchoolSettings = (updatedData) => {
  const existing = getSchoolSettings() || {};

  const merged = {
    ...existing,
    ...updatedData,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    "schoolSettings",
    JSON.stringify(merged)
  );
};

export const clearSchoolSettings = () => {
  localStorage.removeItem("schoolSettings");
};

export const resetSchoolSettings = () => {
  localStorage.removeItem("schoolSettings");
};

export const hasSchoolSettings = () => {
  return getSchoolSettings() !== null;
};