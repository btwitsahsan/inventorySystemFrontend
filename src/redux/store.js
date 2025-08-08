import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/features/auth/authSlice";
import customerReducer from "../redux/features/customer/customerSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    customer: customerReducer
  },
});
