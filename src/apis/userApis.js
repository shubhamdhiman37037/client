import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const getusers = createAsyncThunk("getusers", async (role, thunkAPI) => {
  try {
    const response = await api.get(`/findUsers?role=${role}`);
    return response.data.body;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

export const getuserView = createAsyncThunk(
  "getuserview",
  async ({ id }, thunkAPI) => {
    try {
      const response = await api.get(`/findone/${id}`);
      return response.data.body;
    } catch (error) {
      console.log(error);
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const deletUser = createAsyncThunk(
  "deleteuser",
  async ({ id }, thunkAPI) => {
    try {
      const response = await api.delete(`/deleteUser/${id}`);
      return response.data.body;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const changeuserStatus = createAsyncThunk(
  "changeStatus",
  async ({ id, status }, thunkAPI) => {
    try {
      const response = await api.put(`/changeStatus/${id}`, status, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.log("Error in Thunk:", error.response?.data || error.message);
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const updateProfile = createAsyncThunk(
  "user/updateProfile",
  async ({ id, formData }, thunkAPI) => {
    try {
      const response = await api.put(`/editprofile/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data.body;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);
