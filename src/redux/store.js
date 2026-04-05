import { configureStore } from '@reduxjs/toolkit';
import userLoginReducer from '../redux/slice/userLoginSlice';
import userReducer from "../redux/slice/userSlice/userslice"
import propertyReducer from "../redux/slice/propertySlice/propertySlice"
import cmsReducer from "../redux/slice/cmsSlice/cmsSlice"
import contactReducer from "../redux/slice/contactSlice/contactusSlice"
import dashboardReducer from "../redux/slice/dashboardSlice"
import reporteduserReducer from "../redux/slice/reportuserSlice/userreportedSlices"
import favouritepropertyReducer from "../redux/slice/favouritepropertySlice/favouritepropertyslice"
import commonSlice from "./slice/commonSlices/commonSlices";    

export const store = configureStore({
    reducer: {
        userLogin: userLoginReducer,
        user : userReducer,
        property : propertyReducer,
        cms : cmsReducer,
        contactus : contactReducer,
        dashboard: dashboardReducer,
        reportedusers: reporteduserReducer,
        favouriteproperty : favouritepropertyReducer,
        common: commonSlice
    },
});
