import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import customerService from "./customerService";

const initialState = {
  isLoggedIn: false,
  customer:null,
  isError: false,
  isLoading: false,
  isSuccess: false,
  message: "",
  loading: true,
};

// addCustomer
export const addCustomer = createAsyncThunk(
  "customer/addCustomer",
  async (customerData, thunkAPI) => {
    try {
      return await customerService.addCustomer(customerData);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    RESET_AUTH: (state) => {
      state.isError = false;
      state.isSuccess = false;
      state.isLoading = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      
      // addCustomer
      .addCase(addCustomer.pending, (state) => {
        // state.isLoading = true;
      })
      .addCase(addCustomer.fulfilled, (state, action) => {
        // state.isLoading = false;
        state.isSuccess = true;
        state.isLoggedIn = true;
        state.customer = action.payload;
        toast.success("Customer Successfully Added")
        // console.log(action.payload);
      })
      .addCase(addCustomer.rejected, (state, action) => {
        // state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
  },
});

export const { RESET_AUTH } = customerSlice.actions;

export default customerSlice.reducer;
