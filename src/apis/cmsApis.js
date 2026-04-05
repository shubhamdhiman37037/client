import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const getCms = createAsyncThunk("getCms", async ({id}, thunkAPI) => {
    try {
        const response = await api.get(`/getCms/${id}`)
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const updatecms = createAsyncThunk("updatecms", async ({ id, content }, thunkAPI) => {
    try {
        const response = await api.post(`/updateCms/${id}`, { content });
        return response.data.body;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});
