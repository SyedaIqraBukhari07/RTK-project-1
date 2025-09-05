import { configureStore } from "@reduxjs/toolkit";
import bankReducer from "../state/BankSlice"
const store = configureStore({
  reducer: {
    bank: bankReducer
  },
});
export default store;
