import { configureStore } from "@reduxjs/toolkit";
import { CartSlice } from "./Slices/cartSlics";

export const store = configureStore({
    reducer: {
        cart: CartSlice.reducer,
    }
});