import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "./api";

export const getallfavouriteproperties = createAsyncThunk("/getallfavouriteproperties", async(_,thunkAPI)=>{
    try {
        const response = await api.get("/getfavouriteproperties")
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})

export const getfavouritepropertyview = createAsyncThunk("/getfavouritepropertyview", async({id}, thunkAPI)=>{
    try {
        const response = await api.post("/getfavouriteproperty",{id})
        return response.data.body
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})