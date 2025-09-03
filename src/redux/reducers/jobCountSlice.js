import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  jobCount: null,
};

const jobCountSlice = createSlice({
  name: 'count',
  initialState: initialState,

  reducers: {
    setJobCount: (state, action) => {
      state.jobCount = action.payload;
    },
    clearJobCount: state => {
      state.jobCount = null;
    },
  },
});

export const {setJobCount, clearJobCount} = jobCountSlice.actions;
export const jobCount = state => state.jobCount;
export default jobCountSlice.reducer;
