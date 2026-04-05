import { createSlice } from "@reduxjs/toolkit";
import { getusers, getuserView, deletUser, changeuserStatus } from "../../../apis/userApis";
import { act } from "react";
import { updatePassword } from "../../../apis/authenticationApis";

const userSlice = createSlice({
    name: "user",
    initialState: {
        isLoading: false,
        data: null,         
        singleUser: null,   
        isError: false,
        errorMessage: null,
        deleteUser : null,
        userstatus:null,
        password:null
    },
    extraReducers: (builder) => {
        builder
            .addCase(getusers.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getusers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getusers.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
        builder
            .addCase(getuserView.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getuserView.fulfilled, (state, action) => {
                state.isLoading = false;
                state.singleUser = action.payload;
            })
            .addCase(getuserView.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching user failed.";
            });
        builder
            .addCase(deletUser.pending,(state)=>{
                state.isLoading = true;
                state.isError = false,
                state.errorMessage = null;
            })
            .addCase(deletUser.fulfilled,(state, action)=>{
                state.isLoading = false,
                state.deleteUser = action.payload
            })
            .addCase(deletUser.rejected,(state,action)=>{
                state.isLoading = false;
                state.errorMessage = action.payload || "Error deleting user";
                state.isError = true;
            })
        builder
        .addCase(changeuserStatus.pending,(state)=>{
            state.isLoading = true;
            state.isError = false;
            state.status = null;
        })    
        .addCase(changeuserStatus.fulfilled,(state, action)=>{
            state.isLoading = false;
            state.userstatus = action.payload;
        })
        .addCase(changeuserStatus.rejected,(state, action)=>{
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload || "Error updating status"
        })
        builder
        .addCase(updatePassword.pending,(state)=>{
            state.isLoading = true;
            state.isError = false;
            state.status = null;
        })    
        .addCase(updatePassword.fulfilled,(state, action)=>{
            state.isLoading = false;
            state.password = action.payload;
        })
        .addCase(updatePassword.rejected,(state, action)=>{
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload || "Error updating status"
        })
    
    },
});

export default userSlice.reducer;
