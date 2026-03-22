import canvasReducer, { updateElements, removeElements, clearCanvasState } from './canvasSlice.js';

describe('Canvas Slice Reducer', () => {
  it('should initialize with empty elements', () => {
    const initialState = canvasReducer(undefined, { type: 'unknown' });
    expect(initialState.elements).toEqual({});
    expect(initialState.history.length).toBe(0);
  });

  it('should add new elements', () => {
    const mockElement = { id: '1', type: 'pencil', x: 0, y: 0 };
    const state = canvasReducer(undefined, updateElements([mockElement]));
    expect(state.elements['1']).toEqual(mockElement);
  });

  it('should remove elements', () => {
    const initialState = { elements: { '1': { id: '1', type: 'pencil' } } };
    const state = canvasReducer(initialState, removeElements(['1']));
    expect(state.elements['1']).toBeUndefined();
  });

  it('should clear canvas state', () => {
    const initialState = { elements: { '1': { id: '1', type: 'pencil' } }, history: [[{id: '1'}]], historyStep: 0 };
    const state = canvasReducer(initialState, clearCanvasState());
    expect(state.elements).toEqual({});
    expect(state.history.length).toBe(0);
    expect(state.historyStep).toBe(-1);
  });
});
