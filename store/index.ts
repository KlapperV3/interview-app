import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './feature/counter/counterSlice'
import {recipesApi} from '../store/feature/recipe/recipe';

//Configuration du store Redux avec le reducer du compteur
export const store = configureStore({
  reducer: {
    // Add the generated reducer as a specific top-level slice

    [recipesApi.reducerPath]: recipesApi.reducer,
    counter: counterReducer,
  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(recipesApi.middleware),
});

// Types déduits automatiquement depuis le store
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch