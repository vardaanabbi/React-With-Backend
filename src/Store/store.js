import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../Features/authSlice.js"

const store = configureStore({
    reducer : {
        auth : authSlice
    }
}) ;   // store for reducers  

export default store ; 