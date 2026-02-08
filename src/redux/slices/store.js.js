import { configureStore } from '@reduxjs/toolkit';

// Abhi slices nahi banaye hain, baad mein import karenge
// import authReducer from './slices/authSlice';
// import shipmentReducer from './slices/shipmentSlice';

// Redux Store - Yahan sab state manage hogi
export const store = configureStore({
  reducer: {
    // Abhi empty hai, slices banane ke baad yahan add karenge
  }
});

export default store;