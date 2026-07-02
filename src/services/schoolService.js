export const saveSchoolData = (data) => {
  localStorage.setItem(
    "schoolData",
    JSON.stringify(data)
  );
};

export const getSchoolData = () => {
  const data = localStorage.getItem("schoolData");

  return data ? JSON.parse(data) : null;
};

export const clearSchoolData = () => {
  localStorage.removeItem("schoolData");
};