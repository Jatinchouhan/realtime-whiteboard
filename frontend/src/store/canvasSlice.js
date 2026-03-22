import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  elements: {},
  history: [],
  historyStep: -1,
};

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    setCanvasElements: (state, action) => {
      const elementsMap = {};
      action.payload.forEach(el => {
        elementsMap[el.id] = el;
      });
      state.elements = elementsMap;
    },
    updateElements: (state, action) => {
      action.payload.forEach(el => {
        state.elements[el.id] = el;
      });
    },
    removeElements: (state, action) => {
      action.payload.forEach(id => {
        delete state.elements[id];
      });
    },
    clearCanvasState: (state) => {
      state.elements = {};
      state.history = [];
      state.historyStep = -1;
    },
    pushToHistory: (state, action) => {
      const newHistory = state.history.slice(0, state.historyStep + 1);
      newHistory.push(action.payload);
      state.history = newHistory;
      state.historyStep = newHistory.length - 1;
    },
    setHistoryStep: (state, action) => {
      state.historyStep = action.payload;
    }
  },
});

export const { setCanvasElements, updateElements, removeElements, clearCanvasState, pushToHistory, setHistoryStep } = canvasSlice.actions;
export default canvasSlice.reducer;
