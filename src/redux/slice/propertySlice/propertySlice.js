import { createSlice } from "@reduxjs/toolkit";
import { deletProperty, getProperties, getpropertyView, findProperties } from "../../../apis/propertyApis";

const propertySlice = createSlice({
    name: "properties",
    initialState: {
        isLoading: false,
        data: null,
        isError: false,
        errorMessage: null,
        deletedproperty: null,
        singleView: null
    },
    extraReducers: (builder) => {
        builder
            .addCase(findProperties.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(findProperties.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(findProperties.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
        builder
            .addCase(getProperties.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getProperties.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getProperties.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
        builder
            .addCase(getpropertyView.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getpropertyView.fulfilled, (state, action) => {
                state.isLoading = false;
                state.singleView = action.payload;
            })
            .addCase(getpropertyView.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
        builder
            .addCase(deletProperty.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(deletProperty.fulfilled, (state, action) => {
                state.isLoading = false;
                state.deletedproperty = action.payload;
            })
            .addCase(deletProperty.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
    },
});

export default propertySlice.reducer;
