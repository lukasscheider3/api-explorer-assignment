import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  vi.useFakeTimers();

  afterEach(() => {
    vi.clearAllTimers();
  });

  it('should return the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 500));
    expect(result.current).toBe('initial');
  });

  it('should only update the value after the specified delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }: { value: string; delay: number }) => useDebounce(value, delay), 
      {
        initialProps: { value: 'first', delay: 500 },
      }
    );

    // Value should not change immediately
    rerender({ value: 'second', delay: 500 });
    expect(result.current).toBe('first');

    // Fast-forward time
    act(() => {
      vi.advanceTimersByTime(500);
    });

    // Now the value should be updated
    expect(result.current).toBe('second');
  });

  it('should reset the timeout if the value changes within the delay period', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }: { value: string; delay: number }) => useDebounce(value, delay), 
      {
        initialProps: { value: 'first', delay: 500 },
      }
    );

    rerender({ value: 'second', delay: 500 });
    
    // Fast-forward time by less than the delay
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Change the value again
    rerender({ value: 'third', delay: 500 });
    expect(result.current).toBe('first'); // Should still be the original debounced value

    // Fast-forward time again
    act(() => {
      vi.advanceTimersByTime(500);
    });

    // Now it should be the latest value
    expect(result.current).toBe('third');
  });
});