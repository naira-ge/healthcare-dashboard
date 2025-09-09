/**
 * Performance Optimization Utilities
 * Tools for optimizing React component performance in the design system
 */

import React from 'react';

/**
 * Enhanced React.memo with custom comparison function
 * Optimized for healthcare dashboard components
 */
export function memo<T extends React.ComponentType<any>>(
  Component: T,
  customCompare?: (
    prevProps: React.ComponentProps<T>,
    nextProps: React.ComponentProps<T>
  ) => boolean
): T {
  const defaultCompare = (prevProps: any, nextProps: any) => {
    // Shallow comparison for most props
    const prevKeys = Object.keys(prevProps);
    const nextKeys = Object.keys(nextProps);

    if (prevKeys.length !== nextKeys.length) {
      return false;
    }

    for (const key of prevKeys) {
      // Special handling for common props that change frequently
      if (
        key === 'children' &&
        React.isValidElement(prevProps[key]) &&
        React.isValidElement(nextProps[key])
      ) {
        // For React elements, compare type and key
        if (
          prevProps[key].type !== nextProps[key].type ||
          prevProps[key].key !== nextProps[key].key
        ) {
          return false;
        }
        continue;
      }

      // Special handling for functions
      if (
        typeof prevProps[key] === 'function' &&
        typeof nextProps[key] === 'function'
      ) {
        // If both are functions, assume they're different unless they're the same reference
        if (prevProps[key] !== nextProps[key]) {
          return false;
        }
        continue;
      }

      // Standard shallow comparison
      if (prevProps[key] !== nextProps[key]) {
        return false;
      }
    }

    return true;
  };

  return React.memo(Component, customCompare || defaultCompare) as T;
}

/**
 * Optimized callback hook that automatically memoizes based on dependencies
 */
export function useStableCallback<T extends (...args: any[]) => any>(
  callback: T,
  deps: React.DependencyList = []
): T {
  return React.useCallback(callback, deps);
}

/**
 * Memoized value hook with deep comparison option
 */
export function useStableValue<T>(
  factory: () => T,
  deps: React.DependencyList,
  deepCompare = false
): T {
  const memoizedValue = React.useMemo(factory, deps);

  if (!deepCompare) {
    return memoizedValue;
  }

  // Use ref to store previous value for deep comparison
  const prevValueRef = React.useRef<T>();
  const prevDepsRef = React.useRef<React.DependencyList>();

  // Deep comparison for dependencies
  const depsChanged =
    !prevDepsRef.current ||
    deps.length !== prevDepsRef.current.length ||
    deps.some((dep, index) => !deepEqual(dep, prevDepsRef.current![index]));

  if (depsChanged) {
    prevValueRef.current = memoizedValue;
    prevDepsRef.current = deps;
  }

  return prevValueRef.current!;
}

/**
 * Deep equality comparison function
 */
function deepEqual(a: any, b: any): boolean {
  if (a === b) return true;

  if (a == null || b == null) return false;

  if (typeof a !== typeof b) return false;

  if (typeof a !== 'object') return false;

  if (Array.isArray(a) !== Array.isArray(b)) return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!keysB.includes(key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }

  return true;
}

/**
 * Virtual scrolling hook for large lists
 * Optimized for healthcare data tables with 1000+ records
 */
export function useVirtualScrolling<T>({
  items,
  itemHeight,
  containerHeight,
  overscan = 5
}: {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
}) {
  const [scrollTop, setScrollTop] = React.useState(0);

  const visibleRange = React.useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight),
      items.length - 1
    );

    return {
      start: Math.max(0, startIndex - overscan),
      end: Math.min(items.length - 1, endIndex + overscan)
    };
  }, [scrollTop, itemHeight, containerHeight, items.length, overscan]);

  const visibleItems = React.useMemo(() => {
    return items.slice(visibleRange.start, visibleRange.end + 1);
  }, [items, visibleRange.start, visibleRange.end]);

  const totalHeight = items.length * itemHeight;
  const offsetY = visibleRange.start * itemHeight;

  const handleScroll = React.useCallback(
    (event: React.UIEvent<HTMLElement>) => {
      setScrollTop(event.currentTarget.scrollTop);
    },
    []
  );

  return {
    visibleItems,
    totalHeight,
    offsetY,
    handleScroll,
    visibleRange
  };
}

/**
 * Debounced state hook for search inputs
 */
export function useDebouncedState<T>(
  initialValue: T,
  delay: number = 300
): [T, T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = React.useState<T>(initialValue);
  const [debouncedValue, setDebouncedValue] = React.useState<T>(initialValue);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return [value, debouncedValue, setValue];
}

/**
 * Intersection observer hook for lazy loading
 */
export function useIntersectionObserver(
  target: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
): IntersectionObserverEntry | null {
  const [entry, setEntry] = React.useState<IntersectionObserverEntry | null>(
    null
  );

  React.useEffect(() => {
    if (!target.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setEntry(entry);
    }, options);

    observer.observe(target.current);

    return () => {
      observer.disconnect();
    };
  }, [target, options.root, options.rootMargin, options.threshold]);

  return entry;
}

/**
 * Performance monitoring hook
 */
export function usePerformanceMonitor(name: string) {
  const startTimeRef = React.useRef<number>();

  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.performance) {
      startTimeRef.current = performance.now();

      return () => {
        if (startTimeRef.current) {
          const duration = performance.now() - startTimeRef.current;
          console.debug(`[Performance] ${name}: ${duration.toFixed(2)}ms`);
        }
      };
    }
  }, [name]);

  const measure = React.useCallback(
    (operation: string) => {
      if (
        typeof window !== 'undefined' &&
        window.performance &&
        startTimeRef.current
      ) {
        const duration = performance.now() - startTimeRef.current;
        console.debug(
          `[Performance] ${name} - ${operation}: ${duration.toFixed(2)}ms`
        );
      }
    },
    [name]
  );

  return { measure };
}

/**
 * Optimized table row component for large datasets
 */
export const OptimizedTableRow = memo<{
  children: React.ReactNode;
  index: number;
  isSelected?: boolean;
  onClick?: () => void;
}>(({ children, index, isSelected, onClick }) => {
  return (
    <tr
      className={cn(
        'hover:bg-neutral-50 transition-colors cursor-pointer',
        isSelected && 'bg-primary-50'
      )}
      onClick={onClick}
      style={{
        // Use transform for better performance than changing layout
        transform: `translateZ(0)`
      }}
    >
      {children}
    </tr>
  );
});

OptimizedTableRow.displayName = 'OptimizedTableRow';

/**
 * Batch update reducer for handling multiple state updates efficiently
 */
export function useBatchedUpdates<T extends Record<string, any>>(
  initialState: T
): [T, (updates: Partial<T>) => void, () => void] {
  const [state, setState] = React.useState<T>(initialState);
  const pendingUpdatesRef = React.useRef<Partial<T>>({});
  const timeoutRef = React.useRef<NodeJS.Timeout>();

  const flushUpdates = React.useCallback(() => {
    if (Object.keys(pendingUpdatesRef.current).length > 0) {
      setState((prevState) => ({
        ...prevState,
        ...pendingUpdatesRef.current
      }));
      pendingUpdatesRef.current = {};
    }
  }, []);

  const batchUpdate = React.useCallback(
    (updates: Partial<T>) => {
      pendingUpdatesRef.current = {
        ...pendingUpdatesRef.current,
        ...updates
      };

      // Debounce the actual state update
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(flushUpdates, 0);
    },
    [flushUpdates]
  );

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return [state, batchUpdate, flushUpdates];
}

// Re-export optimized utilities
export { cn } from './components/utils';
