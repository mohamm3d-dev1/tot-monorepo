import { StateCreator } from 'zustand';

import type { CompareState } from './state';
import { initialValues } from './state';

export const compareSlice: StateCreator<CompareState> = (set, get) => ({
  compare: {
    default: initialValues.compare.default,
    addToCompare: (action) =>
      set((state) => {
        const updated = [...new Set([...(state.compare.default ?? []), action])];
        localStorage.setItem('compare', JSON.stringify(updated));
        return {
          compare: {
            ...state.compare,
            default: updated,
          },
        };
      }),
    removeFromCompare: (action) =>
      set((state) => {
        const updated = state.compare.default?.filter((id) => id !== action);
        localStorage.setItem('compare', JSON.stringify(updated));
        return {
          compare: {
            ...state.compare,
            default: updated,
          },
        };
      }),
  },
});
