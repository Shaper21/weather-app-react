import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Funkcja pobierająca bieżącą pogodę
export const getCurrentWeather = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric', // Pobieramy zawsze w Celsjuszach
        lang: 'pl'       // Opisy pogody po polsku
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Błąd pobierania pogody dla ${city}:`, error);
    return null;
  }
};

export const getForecast = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
        lang: 'pl'
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Błąd prognozy dla ${city}:`, error);
    return null;
  }
};
