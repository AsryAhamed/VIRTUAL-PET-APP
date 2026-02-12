const STORAGE_KEY = 'virtualPetData';

export const savePetData = (petData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(petData));
    return true;
  } catch (error) {
    console.error('Error saving pet data:', error);
    return false;
  }
};

export const loadPetData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading pet data:', error);
    return null;
  }
};

export const clearPetData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing pet data:', error);
    return false;
  }
};

export const saveActionHistory = (action) => {
  try {
    const historyKey = 'petActionHistory';
    const history = JSON.parse(localStorage.getItem(historyKey) || '[]');
    history.unshift({
      action,
      timestamp: new Date().toISOString()
    });
    // Keep only last 50 actions
    const trimmedHistory = history.slice(0, 50);
    localStorage.setItem(historyKey, JSON.stringify(trimmedHistory));
    return true;
  } catch (error) {
    console.error('Error saving action history:', error);
    return false;
  }
};

export const getActionHistory = () => {
  try {
    const historyKey = 'petActionHistory';
    return JSON.parse(localStorage.getItem(historyKey) || '[]');
  } catch (error) {
    console.error('Error getting action history:', error);
    return [];
  }
};