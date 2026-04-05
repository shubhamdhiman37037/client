import { createSlice } from "@reduxjs/toolkit";
import { getCms, updatecms } from "../../../apis/cmsApis";

const propertySlice = createSlice({
    name: "cms",
    initialState: {
        isLoading: false,
        data: null,         
        isError: false,
        errorMessage: null,
        updatedata : null,
        singleView:null
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCms.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getCms.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getCms.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
        builder
            .addCase(updatecms.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(updatecms.fulfilled, (state, action) => {
                state.isLoading = false;
                state.updatedata = action.payload;
            })
            .addCase(updatecms.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
    },
});

export default propertySlice.reducer;
