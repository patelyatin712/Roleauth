import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "../store/loginSlice";
const store = configureStore({
  reducer: {
    user: loginSlice,
  },
});

export default store;
