import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  temperatureUnit: 'celsius', // 'celsius' or 'fahrenheit'
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTemperatureUnit: (state) => {
      state.temperatureUnit = state.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius';
    },
    setTemperatureUnit: (state, action) => {
      state.temperatureUnit = action.payload;
    },
  },
});

export const { toggleTemperatureUnit, setTemperatureUnit } = uiSlice.actions;
export default uiSlice.reducer;