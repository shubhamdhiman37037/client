import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const getreportedusers = createAsyncThunk("getreportedusers", async ({ id }, thunkAPI) => {
    try {
        const response = await api.post(`/getreportedusers`, { id });
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const getallreportedusers = createAsyncThunk("getallreportedusers", async ({ role }, thunkAPI) => {
    try {
        const response = await api.get(`/getallreportedusers/${role}`)
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})