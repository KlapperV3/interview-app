// outsource dependencies
import { configureStore } from '@reduxjs/toolkit'

// local dependencies
import {fakeStoreApi} from "../services/fakeStoreApi";
import counterReducer from './feature/counter/counterSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [fakeStoreApi.reducerPath]: fakeStoreApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(fakeStoreApi.middleware),
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
