import { createSlice } from '@reduxjs/toolkit';

interface Memory {
  name: string;
  mood: string;
  date: string;
  desc: string;
}

interface MemoryState {
  memories: Memory[];
}

const initialState: MemoryState = {
  memories: []
};

const memorySlice = createSlice({
  name: 'memories',
  initialState,
  reducers: {
    addMemory: (state, action) => {
      state.memories.push(action.payload);
    },
    editMemory: (state, action) => {
      const { oldName, updated } = action.payload;
      const index = state.memories.findIndex(m => m.name === oldName);
      if (index !== -1) {
        state.memories[index] = updated;
      }
    },
    removeMemory: (state, action) => {
      const { name } = action.payload;
      const index = state.memories.findIndex(m => m.name === name);
      if (index !== -1) {
        state.memories.splice(index, 1);
      }
    }
  },
});

export const { addMemory, editMemory, removeMemory } = memorySlice.actions;
export default memorySlice.reducer;
