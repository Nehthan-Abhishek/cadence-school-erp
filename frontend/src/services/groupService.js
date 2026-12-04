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

// Generate Temporary ID
const generateId = () => {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 9)
  );
};

// Add Group
export const addGroup = (group) => {
  const groups = getGroups();

  groups.push({
    id: generateId(),
    ...group,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  saveGroups(groups);
};

// Update Group
export const updateGroup = (id, updatedData) => {
  const groups = getGroups();

  const updatedGroups = groups.map((group) =>
    group.id === id
      ? {
          ...group,
          ...updatedData,
          updatedAt: new Date().toISOString(),
        }
      : group
  );

  saveGroups(updatedGroups);
};

// Delete Group
export const deleteGroup = (id) => {
  const groups = getGroups();

  const filtered = groups.filter(
    (group) => group.id !== id
  );

  saveGroups(filtered);
};

// Get Group By ID
export const getGroupById = (id) => {
  return getGroups().find(
    (group) => group.id === id
  );
};

// Clear All Groups
export const clearGroups = () => {
  localStorage.removeItem("groups");
};