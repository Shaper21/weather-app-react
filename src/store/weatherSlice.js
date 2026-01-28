import { createSlice } from '@reduxjs/toolkit';

// Sprawdzamy, czy użytkownik ma już zapisane ustawienia w przeglądarce
const savedUnit = localStorage.getItem('unit') || 'C';
const savedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    unit: savedUnit, // 'C' lub 'F'
    favorites: savedFavorites, // Lista ulubionych miast
    loading: false,
    error: null,
  },
  reducers: {
    toggleUnit: (state) => {
      state.unit = state.unit === 'C' ? 'F' : 'C';
      localStorage.setItem('unit', state.unit);
    },
    toggleFavorite: (state, action) => {
      const city = action.payload;
      const isFavorite = state.favorites.includes(city);
      
      if (isFavorite) {
        state.favorites = state.favorites.filter(c => c !== city);
      } else {
        state.favorites.push(city);
      }
      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    }
  }
});

export const { toggleUnit, toggleFavorite } = weatherSlice.actions;
export default weatherSlice.reducer;
