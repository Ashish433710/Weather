import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const loadHistory = () => {
  try {
    const saved = localStorage.getItem("searchHistory");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveHistory = (history) => {
  localStorage.setItem("searchHistory", JSON.stringify(history));
};

export const fetchLocation = createAsyncThunk(
  "location/fetchLocation",
  async (cityName, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cityName
        )}&count=1&language=en&format=json`
      );
      const data = await res.json();

      if (!data.results || data.results.length === 0) {
        return rejectWithValue("City not found");
      }

      const place = data.results[0];
      return {
        city: place.name,
        country: place.country,
        latitude: place.latitude,
        longitude: place.longitude,
        timezone: place.timezone,
      };
    } catch (err) {
      return rejectWithValue("Failed to fetch location");
    }
  }
);

const locationSlice = createSlice({
  name: "location",
  initialState: {
    city: "",
    country: "",
    latitude: null,
    longitude: null,
    timezone: "",
    searchHistory: loadHistory(),
    loading: false,
    error: null,
  },
  reducers: {
    addSearchHistory: (state, { payload }) => {
      state.searchHistory = [
        payload,
        ...state.searchHistory.filter((c) => c !== payload),
      ].slice(0, 5);
      saveHistory(state.searchHistory);
    },
    clearSearchHistory: (state) => {
      state.searchHistory = [];
      saveHistory([]);
    },
    setLocationData: (state, action) => {
      state.coordinates = action.payload.coordinates;
      state.city = action.payload.city;
      state.country = action.payload.country;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLocation.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.city = payload.city;
        state.country = payload.country;
        state.latitude = payload.latitude;
        state.longitude = payload.longitude;
        state.timezone = payload.timezone;
      })
      .addCase(fetchLocation.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload || "Location lookup failed";
      });
  },
});

export const { setLocationData, addSearchHistory, clearSearchHistory } = locationSlice.actions;
export default locationSlice.reducer;
