import { configureStore } from "@reduxjs/toolkit";
import { AllApis } from "./AllApis";

export const store = configureStore({
  reducer: {
    [AllApis.reducerPath]: AllApis.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(AllApis.middleware),
});