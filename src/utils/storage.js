// Storage manager for Smrithisathi
// Provides offline-first persistence with LocalStorage & cloud sync timestamping

const STORAGE_PREFIX = "smrithisathi_";

export const loadData = (key, defaultVal) => {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : defaultVal;
  } catch (err) {
    console.error(`Error loading key ${key} from localStorage:`, err);
    return defaultVal;
  }
};

export const saveData = (key, data) => {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
    localStorage.setItem(STORAGE_PREFIX + "last_sync", new Date().toISOString());
  } catch (err) {
    console.error(`Error saving key ${key} to localStorage:`, err);
  }
};

export const getLastSyncTime = () => {
  return localStorage.getItem(STORAGE_PREFIX + "last_sync") || new Date().toISOString();
};
