import { createSlice } from "@reduxjs/toolkit";
import { fetchDashboardData } from "../../apis/dashboardApi"; 

const dashboardSlice = createSlice({
    name: "dashboard",
    initialState: {
        isLoading: false,
        data: null,
        isError: false,
        errorMessage: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDashboardData.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(fetchDashboardData.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(fetchDashboardData.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Dashboard fetch failed.";
            });
    },
});
export default dashboardSlice.reducer;
