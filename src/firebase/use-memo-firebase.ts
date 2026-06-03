
'use client';

import { useMemo, useRef } from 'react';

export function useMemoFirebase<T>(factory: () => T, dependencies: any[]): T {
  const ref = useRef<T | null>(null);
  const depsRef = useRef<any[]>([]);

  const depsChanged = dependencies.some((dep, i) => dep !== depsRef.current[i]);

  if (depsChanged || ref.current === null) {
    ref.current = factory();
    depsRef.current = dependencies;
  }

  return ref.current;
}
