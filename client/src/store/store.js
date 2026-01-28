import { configureStore } from '@reduxjs/toolkit'
import todoReducer from '../features/todoSlice'
import { productApi } from '../services/products'

// Agar future me User CRUD add karenge, yaha import karke add kar sakte hain
// import { userApi } from '../services/users'

export const store = configureStore({
  reducer: {
    // TODO slice
    todos: todoReducer,

    // RTK Query product API slice
    [productApi.reducerPath]: productApi.reducer,

    // Future: user API slice
    // [userApi.reducerPath]: userApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productApi.middleware
      // future: , userApi.middleware
    ),

  devTools: process.env.NODE_ENV !== 'production', // Redux DevTools enable
})

