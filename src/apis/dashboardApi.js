import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const fetchDashboardData = createAsyncThunk("dashboard", async (_, thunkAPI) => {
    try {
        const response = await api.get("/dashboard");
        return response.data.body;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
}
);
