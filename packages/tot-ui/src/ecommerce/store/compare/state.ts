export interface CompareState {
  compare: {
    default?: Array<string>;
    addToCompare: (action: string) => void;
    removeFromCompare: (action: string) => void;
  };
}
const getInitialCompare = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('compare') || '[]');
  } catch {
    return [];
  }
};
export const initialValues: CompareState = {
  compare: {
    default: getInitialCompare(),
    addToCompare: (action: string) => {},
    removeFromCompare: (action: string) => {},
  },
};
