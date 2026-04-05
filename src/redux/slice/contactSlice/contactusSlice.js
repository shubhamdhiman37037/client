import { createSlice } from "@reduxjs/toolkit";
import {getcontactus, getcontactusdetail  } from "../../../apis/contactusApis";

const userSlice = createSlice({
    name: "contactus",
    initialState: {
        isLoading: false,
        data: null,         
        singleUser: null,   
        isError: false,
        errorMessage: null,
        deleteUser : null
    },
    extraReducers: (builder) => {
        builder
            .addCase(getcontactus.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getcontactus.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getcontactus.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
        builder
            .addCase(getcontactusdetail.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getcontactusdetail.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getcontactusdetail.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
    },
});

export default userSlice.reducer;
