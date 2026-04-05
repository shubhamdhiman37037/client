import { createSlice } from "@reduxjs/toolkit";
import { getallfavouriteproperties, getfavouritepropertyview } from "../../../apis/favouritepropertyApi";

const propertySlice = createSlice({
    name: "favourite_property",
    initialState: {
        isLoading: false,
        data: null,         
        isError: false,
        errorMessage: null,
    },
    extraReducers: (builder) => {
        builder
            .addCase(getallfavouriteproperties.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getallfavouriteproperties.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getallfavouriteproperties.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
        builder
            .addCase(getfavouritepropertyview.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.errorMessage = null;
            })
            .addCase(getfavouritepropertyview.fulfilled, (state, action) => {
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getfavouritepropertyview.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.errorMessage = action.payload || "Fetching users failed.";
            });
    },
});

export default propertySlice.reducer;
