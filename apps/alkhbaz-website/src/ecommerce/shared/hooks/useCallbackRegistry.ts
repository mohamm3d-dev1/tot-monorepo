import { useCallback, useRef } from 'react';

import { SafeActionCallbackRegistry } from '../types';

export function useCallbackRegistry<T extends SafeActionCallbackRegistry>() {
  const callbacksRef = useRef<T>({} as T);

  const registerCallbacks = useCallback(<K extends keyof T>(action: K, callbacks: T[K]) => {
    callbacksRef.current[action] = callbacks;
  }, []);
  return {
    callbacksRef,
    registerCallbacks,
  };
}
