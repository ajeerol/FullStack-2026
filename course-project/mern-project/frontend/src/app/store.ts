import { configureStore } from "@reduxjs/toolkit"

// The store setup is wrapped in `makeStore` to allow reuse
// when setting up tests that need the same store config
export const makeStore = () => {
  const store = configureStore({
    reducer: {}
  })
  return store
}

export const store = makeStore();

