import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const { meal, price } = action.payload;

      const existingItem = state.items.find(
        (item) => item.idMeal === meal.idMeal,
      );

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice += price;
      } else {
        // We spread the meal object and add our extra tracking fields
        state.items.push({
          ...meal,
          price,
          quantity: 1,
          totalPrice: price,
        });
      }

      state.totalAmount += price;
    },

    removeFromCart(state, action) {
      const idMeal = action.payload;
      const existingItem = state.items.find((item) => item.idMeal === idMeal);

      if (!existingItem) return;

      if (existingItem.quantity === 1) {
        state.items = state.items.filter((item) => item.idMeal !== idMeal);
      } else {
        existingItem.quantity -= 1;
        existingItem.totalPrice -= existingItem.price;
      }

      state.totalAmount -= existingItem.price;
    },

    clearCart(state) {
      state.items = [];
      state.totalAmount = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
