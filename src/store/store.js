import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "./../features/weather/weatherSlice";
import locationReducer from "./../features/location/locationSlice";
import uiReducer from './../features/ui/uiSlice';

const store = configureStore({
  reducer: {
    weather: weatherReducer,
    location: locationReducer,
    ui: uiReducer
  },
});

export default store;
