import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {RootState} from '../../../store';


export interface CounterState {
  value: number
}

const initialState: CounterState = {
  value:0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: state => {
      state.value += 1;
    },
    decrement: state => {
      state.value -= 1;
    },
    // Si on veut ajouter une valeur spécifique au compteur
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

// Actions générées automatiquement, dispatchables dans les composants
export const {increment, decrement, incrementByAmount} = counterSlice.actions;

// Sélecteur pour accéder à la valeur du compteur
export const selectCount = (state: RootState) => state.counter.value;

export default counterSlice.reducer