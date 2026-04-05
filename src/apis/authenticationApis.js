import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const userLogin = createAsyncThunk(
  "userLogin",
  async ({ email, password }, thunkAPI) => {
    try {
      const response = await api.post(`/login`, { email, password });
      const user = response.data.body;
      const token = response.data.token;
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", JSON.stringify(token));
      return { user, token };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const updatePassword = createAsyncThunk(
  "changePassword",
  async ({ email, oldPassword, newPassword, confirmPassword }, thunkAPI) => {
    try {
      const response = await api.put(`/changePassword`, {
        email,
        oldPassword,
        newPassword,
        confirmPassword,
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);
