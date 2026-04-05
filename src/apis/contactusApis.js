import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const getcontactus = createAsyncThunk("getcontactus", async (_, thunkAPI) => {
    try {
        const response = await api.get(`/getcontactus`)
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const getcontactusdetail = createAsyncThunk("getcontactusdetail", async({id}, thunkAPI)=>{
    try {
        const response = await api.post("/getcontactusdetails",{id})
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})