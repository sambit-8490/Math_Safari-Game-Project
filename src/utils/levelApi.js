const API_BASE_URL = 'http://localhost:8000/api';

export const fetchLevel = async (gameType) => {
  try {
    const response = await fetch(`${API_BASE_URL}/level/${gameType}`);
    if (!response.ok) throw new Error('Failed to fetch level');
    return await response.json();
  } catch (error) {
    console.error('Error fetching level:', error);
    // Return default level if API fails
    return { gameType, currentLevel: 1, lastAccuracy: 0 };
  }
};

export const updateLevel = async (gameType, accuracy) => {
  try {
    const response = await fetch(`${API_BASE_URL}/level/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ gameType, accuracy }),
    });
    if (!response.ok) throw new Error('Failed to update level');
    return await response.json();
  } catch (error) {
    console.error('Error updating level:', error);
    return null;
  }
};
