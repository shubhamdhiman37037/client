import { createSlice } from "@reduxjs/toolkit";
import { userLogin } from "../../apis/authenticationApis";

const userLoginSlice = createSlice({
    name: "userLogin",
    initialState: {
        isLoading: false,
        data: null,
        isError: false,
        errorMessage: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(userLogin.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(userLogin.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(userLogin.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Login failed.";
            });
    },
});

export default userLoginSlice.reducer;
