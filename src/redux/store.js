import {flightApi} from "./flightApi.js";
import {configureStore} from "@reduxjs/toolkit";

export const store = configureStore({
    reducer: {
        [flightApi.reducerPath]: flightApi.reducer,
    },
    middleware: (getDefaultMiddleware) => {
  return getDefaultMiddleware().concat(flightApi.middleware);
    }
})