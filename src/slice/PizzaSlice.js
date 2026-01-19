import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  pizzas: [],
  quantity: 0,
  totalPrice:0
};

export const pizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {
    addPizza: (state, actions) => {
      const findPizza = state.pizzas.find((el) => el.id === actions.payload.id);

      if (findPizza) {
        state.pizzas = state.pizzas.map((el) => ({
          ...el,
          quantity: el.quantity + 1,
          summa: (el.quantity+1) * el.prize,
        }));
      } else {
        state.pizzas.push({
          ...actions.payload,
          quantity: 1,
          summa:actions.payload.prize
        });
      }
      state.totalPrice=state.pizzas.reduce((acc,el)=>acc+el.quantity*el.prize,0)
    },
  },
});

export const { addPizza } = pizzaSlice.actions;
