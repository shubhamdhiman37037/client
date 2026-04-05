import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const findProperties = createAsyncThunk("findProperties", async (_, thunkAPI) => {
    try {
        const response = await api.get(`/findProperties`)
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const getProperties = createAsyncThunk("getProperties", async (_, thunkAPI) => {
    try {
        const response = await api.get(`/getProperties`)
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const getpropertyView = createAsyncThunk("getpropertyView", async ({ id }, thunkAPI) => {
    try {
        const response = await api.get(`/getProperty/${id}`)
        return response.data.body
    } catch (error) {
        console.log(error);
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const deletProperty = createAsyncThunk("deletProperty", async ({ id }, thunkAPI) => {
    try {
        const response = await api.delete(`/deleteproperty/${id}`)
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})