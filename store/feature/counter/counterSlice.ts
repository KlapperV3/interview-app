import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface CounterState {}

const initialState: CounterState = {}

export const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    count: 0,
  },
  reducers: {
    updateCount: (state, action) => {
      state.count = action.payload;
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateCount } = counterSlice.actions

export default counterSlice.reducer