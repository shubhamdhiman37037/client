import { createSlice } from "@reduxjs/toolkit";
import { getallreportedusers, getreportedusers } from "../../../apis/reportuserApis"

const reporteduserSlice = createSlice({
    name: "reportedusers",
    initialState: {
        isLoading: false,
        data: null,
        isError: false,
        errorMessage: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(getallreportedusers.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getallreportedusers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getallreportedusers.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Reported Users fetch failed.";
            });
        builder
            .addCase(getreportedusers.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getreportedusers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getreportedusers.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Reported Users fetch failed.";
            });
    },
});
export default reporteduserSlice.reducer;
