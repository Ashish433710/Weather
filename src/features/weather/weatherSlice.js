import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.open-meteo.com/v1";
const DEFAULT_LAT = Number(import.meta.env.VITE_DEFAULT_LAT ?? 19.0760);   // Mumbai
const DEFAULT_LON = Number(import.meta.env.VITE_DEFAULT_LON ?? 72.8777);

export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async ({ lat = DEFAULT_LAT, lon = DEFAULT_LON } = {}, { rejectWithValue }) => {
    try {
      const url = `${API_BASE_URL}/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m,precipitation,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum&timezone=auto`;
      const { data } = await axios.get(url);
      return data;
    } catch (err) {
      return rejectWithValue("Failed to fetch weather");
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: { current: null, hourly: [], daily: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchWeather.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(fetchWeather.fulfilled, (s, { payload }) => {
        s.loading = false;
        s.current = payload.current_weather;
        s.hourly = payload.hourly;
        s.daily = payload.daily;
     })
     .addCase(fetchWeather.rejected, (s, { payload }) => {
        s.loading = false;
        s.error = payload || "Weather fetch failed";
     });
  },
});

export default weatherSlice.reducer;
