export const getSchoolSettings = () => {
  const data = localStorage.getItem("schoolSettings");
  return data ? JSON.parse(data) : null;
};

export const saveSchoolSettings = (settings) => {
  localStorage.setItem(
    "schoolSettings",
    JSON.stringify(settings)
  );
};

export const clearSchoolSettings = () => {
  localStorage.removeItem("schoolSettings");
};