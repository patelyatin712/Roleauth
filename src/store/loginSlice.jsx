import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loggedUser: JSON.parse(localStorage.getItem("loggedUser")) || null,
  token: localStorage.getItem("accessToke") || null,
};

const loginSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      //   debugger;
      //   console.log(action);

      state.loggedUser = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem("loggedUser", JSON.stringify(action.payload.user));
      localStorage.setItem("accessToke", action.payload.token);
    },
  },
});

export const { setUser } = loginSlice.actions;
export const userLogeddata = (state) => state?.user.loggedUser || [];

export default loginSlice.reducer;
