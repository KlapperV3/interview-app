import {configureStore} from '@reduxjs/toolkit';
import counterReducer from './feature/counter/counterSlice';
import {fakestoreApi} from '../api/fakestoreapi';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [fakestoreApi.reducerPath]: fakestoreApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(fakestoreApi.middleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
