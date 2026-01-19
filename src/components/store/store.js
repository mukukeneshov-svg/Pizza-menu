import { configureStore } from "@reduxjs/toolkit";
import { pizzaSlice } from "../../slice/PizzaSlice";

export const store=configureStore({
   reducer:{
    pizza:pizzaSlice.reducer
   }
})