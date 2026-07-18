export const getGroups = () => {
  const data = localStorage.getItem("groups");
  return data ? JSON.parse(data) : [];
};

export const saveGroups = (groups) => {
  localStorage.setItem(
    "groups",
    JSON.stringify(groups)
  );
};

export const addGroup = (group) => {
  const groups = getGroups();

  groups.push({
    ...group,
    createdAt: new Date().toISOString(),
  });

  saveGroups(groups);
};