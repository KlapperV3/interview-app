import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './feature/counter/counterSlice'

//Configuration du store Redux avec le reducer du compteur
export const store = configureStore({
  reducer: {
    counter: counterReducer
  },
})

// Types déduits automatiquement depuis le store
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch