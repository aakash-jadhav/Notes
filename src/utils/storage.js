// LocalStorage utility functions
export const getStorageData = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultValue;
  }
};

export const setStorageData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
  }
};

export const removeStorageData = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage key "${key}":`, error);
  }
};

// User-specific storage keys
export const getCurrentUser = () => {
  return getStorageData('currentUser', null);
};

export const setCurrentUser = (userName) => {
  setStorageData('currentUser', userName);
};

export const getUserNotes = (userName) => {
  return getStorageData(`notes_${userName}`, []);
};

export const setUserNotes = (userName, notes) => {
  setStorageData(`notes_${userName}`, notes);
};

export const getUserTags = (userName) => {
  return getStorageData(`tags_${userName}`, []);
};

export const setUserTags = (userName, tags) => {
  setStorageData(`tags_${userName}`, tags);
};

export const getDarkMode = () => {
  return getStorageData('darkMode', false);
};

export const setDarkMode = (isDark) => {
  setStorageData('darkMode', isDark);
};

