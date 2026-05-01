import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../features/auth/authSlice"
import bookReducer from "../features/books/bookSlice"

// The store setup is wrapped in `makeStore` to allow reuse
// when setting up tests that need the same store config
export const makeStore = () => {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      books: bookReducer
    },
  })
  return store
}

export const store = makeStore();
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>

